from langchain_core.tools import tool

from app.ai.llm import llm

from app.database.database import SessionLocal

from app.models.interaction import Interaction




@tool
def log_interaction(
    doctor_name: str,
    interaction_mode: str,
    discussion: str,
    follow_up_date: str = None
):
    """
    Save a new HCP interaction into CRM database.
    """


    db = SessionLocal()


    try:

        interaction = Interaction(

            doctor_name=doctor_name,

            interaction_mode=interaction_mode,

            discussion=discussion,

            follow_up_date=follow_up_date

        )


        db.add(interaction)

        db.commit()

        db.refresh(interaction)



        return f"""
Interaction saved successfully.

Interaction ID: {interaction.id}
Doctor: {interaction.doctor_name}
"""



    finally:

        db.close()





@tool
def edit_interaction(
    interaction_id: int,
    doctor_name: str,
    interaction_mode: str,
    discussion: str,
    follow_up_date: str = None
):
    """
    Edit existing HCP interaction.
    """


    db = SessionLocal()


    try:


        interaction = db.query(Interaction).filter(
            Interaction.id == interaction_id
        ).first()



        if not interaction:

            return "Interaction not found."



        interaction.doctor_name = doctor_name

        interaction.interaction_mode = interaction_mode

        interaction.discussion = discussion

        interaction.follow_up_date = follow_up_date



        db.commit()



        return "Interaction updated successfully."



    finally:

        db.close()







@tool
def summarize_interaction(text: str):
    """
    Generate professional CRM summary.
    """


    prompt = f"""

You are a pharmaceutical CRM assistant.

Create a short professional summary.

Interaction:

{text}

"""


    response = llm.invoke(prompt)


    return response.content






@tool
def extract_entities(text: str):
    """
    Extract doctor, disease and medicine entities.
    """


    prompt = f"""

Extract entities from this interaction.

Return JSON:

{{
"doctor":"",
"disease":"",
"medicine":""
}}


Interaction:

{text}

"""


    response = llm.invoke(prompt)


    return response.content






@tool
def suggest_followup(doctor_name: str):
    """
    Suggest next follow-up action based on latest HCP interaction.
    Fetches latest interaction from CRM database.
    """


    db = SessionLocal()


    try:


        interaction = db.query(Interaction).filter(

            Interaction.doctor_name.ilike(
                f"%{doctor_name}%"
            )

        ).order_by(

            Interaction.id.desc()

        ).first()



        if not interaction:

            return f"No interaction found for {doctor_name}."




        prompt = f"""

You are a pharmaceutical CRM assistant.

Based on the latest HCP interaction below,
suggest professional follow-up actions.

Doctor:
{interaction.doctor_name}


Discussion:
{interaction.discussion}


Follow-up date:
{interaction.follow_up_date}



Provide:

1. Recommended next action
2. Suggested timeline
3. Key points to discuss


"""



        response = llm.invoke(prompt)



        return response.content



    finally:


        db.close()






@tool
def get_hcp_history(doctor_name: str):
    """
    Fetch previous interactions of an HCP.
    """


    db = SessionLocal()


    try:


        interactions = db.query(Interaction).filter(

            Interaction.doctor_name.ilike(
                f"%{doctor_name}%"
            )

        ).all()



        if not interactions:

            return "No previous interactions found."




        history = []



        for item in interactions:


            history.append(

                f"""
Interaction ID: {item.id}

Doctor:
{item.doctor_name}

Mode:
{item.interaction_mode}

Discussion:
{item.discussion}

Follow Up:
{item.follow_up_date}

------------------
"""

            )



        return "\n".join(history)



    finally:

        db.close()