from fastapi import APIRouter, Depends, BackgroundTasks
from typing import Any
from app.db.dependencies import get_db
from app.schemas.pre_registration import PreRegistrationCreate, PreRegistrationResponse
from app.services.pre_registrations_service import create_pre_registration
from app.services.email_service import send_candidate_confirmation, send_admin_notification

router = APIRouter()

@router.post("", response_model=PreRegistrationResponse)
def submit_pre_registration(req: PreRegistrationCreate, background_tasks: BackgroundTasks, db: Any = Depends(get_db)):
    result = create_pre_registration(db, req)
    
    # Send email notification to admin and candidate in background
    req_dict = req.model_dump()
    req_dict["reference"] = result["reference"]
    
    if req.email:
        background_tasks.add_task(send_candidate_confirmation, req.email, req.prenom or "Candidat", result["reference"])
    background_tasks.add_task(send_admin_notification, req_dict)
    
    return result
