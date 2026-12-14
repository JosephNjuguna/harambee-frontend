from pydantic import BaseModel, Field


class PledgeInitiateRequest(BaseModel):
    campaign_id: int = Field(..., gt=0)
    amount: float = Field(..., gt=0)
    phone: str = Field(..., min_length=9, max_length=15)
    backer_email: str | None = None


class PledgeInitiateResponse(BaseModel):
    reference: str
    status: str
    campaign_id: int
    amount: float
    phone: str
    message: str
    mock: bool = False
