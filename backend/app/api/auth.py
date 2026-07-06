from fastapi import APIRouter

router = APIRouter()

@router.get("/", summary="Auth Endpoint")
async def auth():
    return {"message": "This is the Auth endpoint"}