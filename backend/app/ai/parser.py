import json

from app.ai.llm import llm


def extract_form_data(message: str):

    prompt = f"""
You are an AI CRM Assistant.

Extract CRM information from the user message.

Return ONLY JSON.

Format:

{{
    "doctor_name":"",
    "interaction_mode":"Meeting",
    "discussion":"",
    "follow_up_date":"",
    "summary":"",
    "entities":{{
        "doctor":"",
        "disease":"",
        "medicine":""
    }}
}}

User Message:

{message}

Rules:

1 Return only JSON

2 No markdown

3 No explanation

4 If field missing keep empty string

"""

    response = llm.invoke(prompt)

    text = response.content.strip()

    text = text.replace("```json", "")

    text = text.replace("```", "")

    text = text.strip()

    try:

        return json.loads(text)

    except Exception:

        return {

            "doctor_name": "",

            "interaction_mode": "Meeting",

            "discussion": message,

            "follow_up_date": "",

            "summary": "",

            "entities": {

                "doctor": "",

                "disease": "",

                "medicine": ""

            }

        }