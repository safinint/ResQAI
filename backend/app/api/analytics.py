from fastapi import APIRouter

router = APIRouter()

@router.get("/", summary="Analytics Endpoint")
async def analytics():
    return {"message": "This is the Analytics endpoint"}