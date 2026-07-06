from pydantic import BaseModel

class AnalyticsResponse(BaseModel):
    incident_count_by_type: dict
    shelter_utilization_rate: float
    hospital_utilization_rate: float
    average_response_time: float