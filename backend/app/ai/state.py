from typing import TypedDict

from langchain_core.messages import BaseMessage


class CRMState(TypedDict):

    messages: list[BaseMessage]

    doctor_name: str

    interaction_mode: str

    discussion: str

    follow_up_date: str

    summary: str

    entities: dict

    tool_response: str