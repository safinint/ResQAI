from pydantic import BaseModel, Field
from datetime import datetime

class ReportRequest(BaseModel):
    incident_id: int
    report_type: str
    report_details: dict

class ReportResponse(BaseModel):
    id: int
    incident_id: int
    report_type: str
    report_details: dict
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        orm_mode = True