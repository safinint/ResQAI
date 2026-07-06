from pydantic import BaseModel
from typing import List, Optional

class ChatMessage(BaseModel):
    role: str  # "user", "model", or "system"
    content: str

class ChatRequest(BaseModel):
    message: str
    history: List[ChatMessage] = []
    
class ChatResponse(BaseModel):
    reply: str
    recommendations: List[str] = []