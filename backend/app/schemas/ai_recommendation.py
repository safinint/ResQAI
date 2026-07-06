from pydantic import BaseModel

class AIRecommendation(BaseModel):
    incident_id: int
    recommendation_type: str
    recommendation_details: dict