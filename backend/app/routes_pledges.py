import hashlib
import hmac
import json
import os
import time
import uuid
import httpx
from fastapi import APIRouter, Header, HTTPException, Request
from app.schemas import PledgeInitiateRequest, PledgeInitiateResponse
from app.store import pledges_db

router = APIRouter(prefix="/pledges", tags=["Pledges"])

FALLBACK_SECONDS = 180


def normalize_phone(phone: str) -> str:
    cleaned = phone.strip().replace(" ", "").replace("+", "")
    if cleaned.startswith("0") and len(cleaned) == 10:
        return "254" + cleaned[1:]
    return cleaned


def verify_paystack_signature(raw_body: bytes, signature: str | None) -> bool:
    secret = os.getenv("PAYSTACK_WEBHOOK_SECRET", "")
    if not secret or not signature:
        return False
    expected = hmac.new(
        secret.encode("utf-8"),
        msg=raw_body,
        digestmod=hashlib.sha512,
    ).hexdigest()
    return hmac.compare_digest(expected, signature.strip())


async def check_transaction_status(pledge: dict) -> dict:
    reference = pledge["reference"]
    mock_mode = os.getenv("MOCK_PAYMENTS", "true").lower() == "true"

    if mock_mode or pledge.get("mock"):
        if pledge["status"] == "pending":
            pledge["status"] = "failed"
            pledge["failure_reason"] = "Verification timeout in mock mode"
        return pledge

    secret_key = os.getenv("PAYSTACK_SECRET_KEY", "")
    if not secret_key:
        return pledge

    async with httpx.AsyncClient(timeout=15.0) as client:
        response = await client.get(
            f"https://api.paystack.co/transaction/verify/{reference}",
            headers={"Authorization": f"Bearer {secret_key}"},
        )

    if response.status_code == 200:
        body = response.json()
        tx_data = body.get("data") or {}
        tx_status = tx_data.get("status")
        if tx_status == "success":
            pledge["status"] = "success"
        elif tx_status in {"failed", "abandoned", "reversed"}:
            pledge["status"] = "failed"
            pledge["failure_reason"] = tx_data.get("gateway_response") or tx_status

    return pledge


@router.post("/initiate", response_model=PledgeInitiateResponse, status_code=201)
async def initiate_pledge(payload: PledgeInitiateRequest):
    phone = normalize_phone(payload.phone)
    reference = f"PLG-{uuid.uuid4().hex[:10].upper()}"
    mock_mode = os.getenv("MOCK_PAYMENTS", "true").lower() == "true"
    now = time.time()

    if mock_mode:
        pledges_db[reference] = {
            "reference": reference,
            "campaign_id": payload.campaign_id,
            "amount": payload.amount,
            "phone": phone,
            "backer_email": payload.backer_email,
            "status": "pending",
            "created_at": now,
            "mock": True,
        }
        return PledgeInitiateResponse(
            reference=reference,
            status="pending",
            campaign_id=payload.campaign_id,
            amount=payload.amount,
            phone=phone,
            message="Mock payment initiated. Check your phone prompt.",
            mock=True,
        )

    secret_key = os.getenv("PAYSTACK_SECRET_KEY", "")
    if not secret_key:
        raise HTTPException(status_code=500, detail="Paystack secret key not configured")

    email = payload.backer_email or f"{phone}@pledge.local"
    amount_subunit = int(round(payload.amount * 100))

    async with httpx.AsyncClient(timeout=15.0) as client:
        response = await client.post(
            "https://api.paystack.co/charge",
            headers={
                "Authorization": f"Bearer {secret_key}",
                "Content-Type": "application/json",
            },
            json={
                "email": email,
                "amount": amount_subunit,
                "reference": reference,
                "mobile_money": {
                    "phone": phone,
                    "provider": "mpesa",
                },
            },
        )

    data = response.json()
    if response.status_code >= 400 or not data.get("status"):
        raise HTTPException(
            status_code=400,
            detail=data.get("message", "Failed to initiate payment"),
        )

    pledges_db[reference] = {
        "reference": reference,
        "campaign_id": payload.campaign_id,
        "amount": payload.amount,
        "phone": phone,
        "backer_email": email,
        "status": "pending",
        "created_at": now,
        "mock": False,
    }

    return PledgeInitiateResponse(
        reference=reference,
        status="pending",
        campaign_id=payload.campaign_id,
        amount=payload.amount,
        phone=phone,
        message="Payment prompt sent.",
        mock=False,
    )


@router.post("/webhook/paystack")
async def paystack_webhook(
    request: Request,
    x_paystack_signature: str | None = Header(default=None),
):
    raw_body = await request.body()
    if not verify_paystack_signature(raw_body, x_paystack_signature):
        raise HTTPException(status_code=401, detail="Invalid Paystack signature")

    try:
        payload = json.loads(raw_body.decode("utf-8"))
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid JSON payload")

    event = payload.get("event")
    data = payload.get("data") or {}
    reference = data.get("reference")

    if reference and reference in pledges_db:
        if event == "charge.success":
            pledges_db[reference]["status"] = "success"
        elif event == "charge.failed":
            pledges_db[reference]["status"] = "failed"
            pledge_reason = data.get("gateway_response") or "Payment failed"
            pledges_db[reference]["failure_reason"] = pledge_reason

    return {"received": True}


@router.get("/{reference}/status")
async def get_pledge_status(reference: str):
    pledge = pledges_db.get(reference)
    if not pledge:
        raise HTTPException(status_code=404, detail="Pledge not found")

    elapsed = time.time() - pledge.get("created_at", time.time())
    if pledge["status"] == "pending" and elapsed >= FALLBACK_SECONDS:
        pledge = await check_transaction_status(pledge)

    return pledge


@router.post("/{reference}/verify")
async def verify_pledge(reference: str):
    pledge = pledges_db.get(reference)
    if not pledge:
        raise HTTPException(status_code=404, detail="Pledge not found")

    updated = await check_transaction_status(pledge)
    return updated
