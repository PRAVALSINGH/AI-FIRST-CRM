from fastapi import APIRouter
import json

from app.ai.graph import agent
from app.schemas.chat import ChatRequest


router = APIRouter()



@router.post("/chat")
def chat(request: ChatRequest):


    result = agent.invoke(
        {
            "messages": [
                {
                    "role": "user",
                    "content": request.message
                }
            ]
        }
    )



    messages = result["messages"]


    ai_response = messages[-1].content



    form_data = None


    entities = {

        "doctor": "",
        "disease": "",
        "medicine": ""

    }



    for msg in messages:



        # ==========================
        # LOG INTERACTION TOOL CALL
        # ==========================

        if hasattr(msg, "tool_calls") and msg.tool_calls:


            for tool in msg.tool_calls:


                if tool["name"] == "log_interaction":


                    form_data = tool["args"]





        # ==========================
        # EXTRACT ENTITY TOOL OUTPUT
        # ==========================

        if getattr(msg, "type", None) == "tool":



            if msg.name == "extract_entities":


                try:



                    content = msg.content



                    if isinstance(content, dict):

                        entities = content



                    else:


                        # Remove markdown json block

                        content = content.replace(
                            "```json",
                            ""
                        )


                        content = content.replace(
                            "```",
                            ""
                        )


                        entities = json.loads(
                            content.strip()
                        )



                except Exception as e:


                    print(
                        "Entity parse error:",
                        e
                    )






    if form_data:


        return {


            "response": ai_response,


            "success": True,


            "action": "fill_form",




            "form_data": {


                "doctor_name":

                    form_data.get(
                        "doctor_name",
                        ""
                    ),



                "interaction_mode":

                    form_data.get(
                        "interaction_mode",
                        "Meeting"
                    ),



                "discussion":

                    form_data.get(
                        "discussion",
                        ""
                    ),



                "follow_up_date":

                    form_data.get(
                        "follow_up_date",
                        ""
                    )


            },



            "entities": entities


        }






    return {



        "response": ai_response,


        "success": False,


        "action": None,


        "form_data": None,


        "entities": entities


    }