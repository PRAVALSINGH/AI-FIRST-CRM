from pydantic import BaseModel
from datetime import date


class InteractionCreate(BaseModel):
    doctor_name: str
    interaction_mode: str
    discussion: str
    follow_up_date: date | None = None