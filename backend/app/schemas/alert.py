from pydantic import BaseModel, Field
from datetime import datetime

class AlertBase(BaseModel):
    incident_id: int
    status: str

class AlertCreate(AlertBase):
    pass

class Alert(AlertBase):
    id: int
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        orm_mode = True