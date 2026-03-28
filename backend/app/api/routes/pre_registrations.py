from fastapi import APIRouter, Depends
from typing import Any
from app.db.dependencies import get_db
from app.schemas.pre_registration import PreRegistrationCreate, PreRegistrationResponse
from app.services.pre_registrations_service import create_pre_registration

router = APIRouter()

@router.post("", response_model=PreRegistrationResponse)
def submit_pre_registration(req: PreRegistrationCreate, db: Any = Depends(get_db)):
    result = create_pre_registration(db, req)
    return result
