from pydantic import BaseModel, Field
from typing import Optional

class HospitalBase(BaseModel):
    name: str
    location: dict
    capacity: int

class HospitalCreate(HospitalBase):
    pass

class Hospital(HospitalBase):
    id: int
    available_beds: int = 0

    class Config:
        orm_mode = True