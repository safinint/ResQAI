from pydantic import BaseModel, Field
from typing import Optional

class ShelterBase(BaseModel):
    name: str
    location: dict
    capacity: int

class ShelterCreate(ShelterBase):
    pass

class Shelter(ShelterBase):
    id: int
    available_beds: int = 0

    class Config:
        orm_mode = True