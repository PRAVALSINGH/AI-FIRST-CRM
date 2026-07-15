from fastapi import APIRouter

from app.schemas.chat import ChatRequest, ChatResponse
from app.ai.agent import invoke_agent
from app.ai.parser import extract_form_data

router = APIRouter()


@router.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):

    # Step 1: Get AI Response
    ai_response = invoke_agent(request.message)

    # Step 2: Extract structured data
    extracted = extract_form_data(request.message)

    return ChatResponse(
        success=True,
        response=ai_response,
        action="fill_form",
        form_data={
            "doctor_name": extracted.get("doctor_name", ""),
            "interaction_mode": extracted.get("interaction_mode", "Meeting"),
            "discussion": extracted.get("discussion", ""),
            "follow_up_date": extracted.get("follow_up_date", "")
        },
        summary=extracted.get("summary", ""),
        entities={
            "doctor": extracted.get("entities", {}).get("doctor", ""),
            "disease": extracted.get("entities", {}).get("disease", ""),
            "medicine": extracted.get("entities", {}).get("medicine", "")
        }
    )