from typing import Optional
from pydantic import BaseModel


class ChatRequest(BaseModel):
    message: str


class FormData(BaseModel):
    doctor_name: Optional[str] = ""
    interaction_mode: Optional[str] = "Meeting"
    discussion: Optional[str] = ""
    follow_up_date: Optional[str] = ""


class Entities(BaseModel):
    doctor: Optional[str] = ""
    disease: Optional[str] = ""
    medicine: Optional[str] = ""


class ChatResponse(BaseModel):

    success: bool

    response: str

    action: str

    form_data: FormData

    summary: str

    entities: Entities