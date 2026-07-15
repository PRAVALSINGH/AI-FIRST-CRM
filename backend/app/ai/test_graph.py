from app.ai.graph import agent

response = agent.invoke(
    {
        "messages": [
            {
                "role": "user",
                "content": "Summarize this interaction: Doctor discussed diabetes medicine."
            }
        ]
    }
)

print(response["messages"][-1].content)