from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


class IncidentBase(BaseModel):
    title: str
    description: str
    category: str
    severity: str
    latitude: float
    longitude: float
    image_url: Optional[str] = ""


class IncidentCreate(IncidentBase):
    pass


class Incident(IncidentBase):
    id: str
    status: str = "Active"
    created_at: datetime = Field(default_factory=datetime.utcnow)

    model_config = {
        "from_attributes": True
    }