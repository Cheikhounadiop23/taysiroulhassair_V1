from sqlalchemy import Column, Integer, String, Boolean, Text
from app.db.base import Base

class Application(Base):
    __tablename__ = "applications"

    id = Column(Integer, primary_key=True, index=True)
    reference = Column(String, unique=True, index=True, nullable=False)
    parcours = Column(String, nullable=False)
    prenom = Column(String, nullable=False)
    nom = Column(String, nullable=False)
    email = Column(String, nullable=False)
    telephone = Column(String, nullable=False)
    rgpd_checked = Column(Boolean, nullable=False, default=False)
    status = Column(String, nullable=False, default="new")
    admin_note = Column(Text, nullable=False, default="")
    files_json = Column(Text, nullable=False, default="[]")
    payload_json = Column(Text, nullable=False)
    created_at = Column(String, nullable=False)
    updated_at = Column(String, nullable=False)
