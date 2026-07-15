from langgraph.prebuilt import create_react_agent

from app.ai.llm import llm
from app.ai.prompts import SYSTEM_PROMPT

from app.ai.tools import (
    log_interaction,
    edit_interaction,
    summarize_interaction,
    extract_entities,
    suggest_followup,
    get_hcp_history
)

agent = create_react_agent(
    model=llm,

    tools=[
        log_interaction,
        edit_interaction,
        summarize_interaction,
        extract_entities,
        suggest_followup,
        get_hcp_history
    ],

    prompt=SYSTEM_PROMPT
)


def invoke_agent(user_message: str):
    """
    Runs LangGraph agent and returns AI response.
    """

    result = agent.invoke(
        {
            "messages": [
                {
                    "role": "user",
                    "content": user_message
                }
            ]
        }
    )

    return result["messages"][-1].content