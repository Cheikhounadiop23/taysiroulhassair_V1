from sqlalchemy import Column, Integer, String, Text
from app.db.base import Base

class PreRegistration(Base):
    __tablename__ = "pre_registrations"

    id = Column(Integer, primary_key=True, index=True)
    reference = Column(String, unique=True, index=True, nullable=False)
    source_page = Column(String, nullable=False)
    full_name = Column(String, nullable=True)
    prenom = Column(String, nullable=True)
    nom = Column(String, nullable=True)
    email = Column(String, nullable=False)
    telephone = Column(String, nullable=False)
    programme = Column(String, nullable=False)
    campus = Column(String, nullable=True)
    internat = Column(String, nullable=True)
    niveau_etudes = Column(String, nullable=True)
    payload_json = Column(Text, nullable=False)
    created_at = Column(String, nullable=False)
