from sqlalchemy import Column, Integer, String, Text, Date, DateTime
from datetime import datetime

from app.database.database import Base


class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)

    doctor_name = Column(String(100), nullable=False)

    interaction_mode = Column(String(20), nullable=False)

    discussion = Column(Text, nullable=False)

    summary = Column(Text)

    ai_extracted_entities = Column(Text)

    follow_up_date = Column(Date)

    status = Column(String(20), default="completed")

    created_at = Column(DateTime, default=datetime.utcnow)