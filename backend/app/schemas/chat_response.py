from pydantic import BaseModel

class ChatResponse(BaseModel):
    user_id: int
    response: str