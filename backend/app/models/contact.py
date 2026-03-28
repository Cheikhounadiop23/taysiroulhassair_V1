from sqlalchemy import Column, Integer, String, Boolean, Text
from app.db.base import Base

class Contact(Base):
    __tablename__ = "contacts"

    id = Column(Integer, primary_key=True, index=True)
    reference = Column(String, unique=True, index=True, nullable=False)
    prenom = Column(String, nullable=False)
    nom = Column(String, nullable=False)
    email = Column(String, nullable=False)
    telephone = Column(String, nullable=True)
    objet = Column(String, nullable=False)
    message = Column(Text, nullable=False)
    consent = Column(Boolean, nullable=False, default=False)
    payload_json = Column(Text, nullable=False)
    created_at = Column(String, nullable=False)
