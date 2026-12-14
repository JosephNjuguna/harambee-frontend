import os
import uuid
import httpx
from fastapi import APIRouter, HTTPException
from app.schemas import PledgeInitiateRequest, PledgeInitiateResponse
from app.store import pledges_db

router = APIRouter(prefix="/pledges", tags=["Pledges"])


def normalize_phone(phone: str) -> str:
    cleaned = phone.strip().replace(" ", "").replace("+", "")
    if cleaned.startswith("0") and len(cleaned) == 10:
        return "254" + cleaned[1:]
    return cleaned


@router.post("/initiate", response_model=PledgeInitiateResponse, status_code=201)
async def initiate_pledge(payload: PledgeInitiateRequest):
    phone = normalize_phone(payload.phone)
    reference = f"PLG-{uuid.uuid4().hex[:10].upper()}"
    mock_mode = os.getenv("MOCK_PAYMENTS", "true").lower() == "true"

    if mock_mode:
        pledge_record = {
            "reference": reference,
            "campaign_id": payload.campaign_id,
            "amount": payload.amount,
            "phone": phone,
            "backer_email": payload.backer_email,
            "status": "pending",
            "mock": True,
        }
        pledges_db[reference] = pledge_record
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
