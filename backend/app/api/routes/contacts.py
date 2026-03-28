from fastapi import APIRouter, Depends
from typing import Any
from app.db.dependencies import get_db
from app.schemas.contact import ContactCreate, ContactResponse
from app.services.contacts_service import create_contact

router = APIRouter()

@router.post("", response_model=ContactResponse)
def submit_contact(contact: ContactCreate, db: Any = Depends(get_db)):
    result = create_contact(db, contact)
    return result
