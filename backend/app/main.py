from dotenv import load_dotenv
from fastapi import FastAPI
from app.routes_pledges import router as pledges_router

load_dotenv()

app = FastAPI(title="Crowdfunding Pledge API")
app.include_router(pledges_router)


@app.get("/health")
def health_check():
    return {"status": "ok"}
