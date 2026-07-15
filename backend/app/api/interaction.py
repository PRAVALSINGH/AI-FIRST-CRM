from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.interaction import Interaction
from app.schemas.interaction import InteractionCreate

router = APIRouter()


@router.post("/log-interaction")
def log_interaction(data: InteractionCreate, db: Session = Depends(get_db)):

    interaction = Interaction(
        doctor_name=data.doctor_name,
        interaction_mode=data.interaction_mode,
        discussion=data.discussion,
        follow_up_date=data.follow_up_date
    )

    db.add(interaction)
    db.commit()
    db.refresh(interaction)

    return {
        "message": "Interaction Logged Successfully",
        "data": interaction
    }


@router.get("/interactions")
def get_interactions(db: Session = Depends(get_db)):

    interactions = db.query(Interaction).all()

    return interactions


@router.put("/edit-interaction/{interaction_id}")
def edit_interaction(
    interaction_id: int,
    data: InteractionCreate,
    db: Session = Depends(get_db)
):

    interaction = db.query(Interaction).filter(
        Interaction.id == interaction_id
    ).first()

    if not interaction:
        raise HTTPException(
            status_code=404,
            detail="Interaction not found"
        )

    interaction.doctor_name = data.doctor_name
    interaction.interaction_mode = data.interaction_mode
    interaction.discussion = data.discussion
    interaction.follow_up_date = data.follow_up_date

    db.commit()
    db.refresh(interaction)

    return {
        "message": "Interaction Updated Successfully",
        "data": interaction
    }