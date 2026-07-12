from fastapi import APIRouter, Depends, Request, BackgroundTasks
from typing import Any
from app.db.dependencies import get_db
from app.schemas.contact import ContactCreate, ContactResponse
from app.services.contacts_service import create_contact
from app.services.email_service import send_contact_notification

router = APIRouter()

from app.core.limiter import limiter

@router.post("", response_model=ContactResponse)
@limiter.limit("3/minute")
def submit_contact(request: Request, contact: ContactCreate, background_tasks: BackgroundTasks, db: Any = Depends(get_db)):
    result = create_contact(db, contact)
    
    # Send email notification to admin in background
    contact_dict = contact.model_dump()
    contact_dict["reference"] = result["reference"]
    background_tasks.add_task(send_contact_notification, contact_dict)
    
    return result
