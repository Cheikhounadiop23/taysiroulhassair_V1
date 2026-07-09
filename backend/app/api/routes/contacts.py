from fastapi import APIRouter, Depends, Request
from typing import Any
from app.db.dependencies import get_db
from app.schemas.contact import ContactCreate, ContactResponse
from app.services.contacts_service import create_contact

router = APIRouter()

from app.core.limiter import limiter

@router.post("", response_model=ContactResponse)
@limiter.limit("3/minute")
def submit_contact(request: Request, contact: ContactCreate, db: Any = Depends(get_db)):
    result = create_contact(db, contact)
    return result
