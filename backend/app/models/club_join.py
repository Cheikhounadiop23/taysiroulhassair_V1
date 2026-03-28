from sqlalchemy import Column, Integer, String, Text
from app.db.base import Base

class ClubJoin(Base):
    __tablename__ = "club_joins"

    id = Column(Integer, primary_key=True, index=True)
    reference = Column(String, unique=True, index=True, nullable=False)
    club = Column(String, nullable=False)
    prenom = Column(String, nullable=False)
    nom = Column(String, nullable=False)
    email = Column(String, nullable=False)
    whatsapp = Column(String, nullable=True)
    annee_etudes = Column(String, nullable=False)
    campus = Column(String, nullable=True)
    motivations_json = Column(Text, nullable=False)
    competences = Column(String, nullable=True)
    payload_json = Column(Text, nullable=False)
    created_at = Column(String, nullable=False)
