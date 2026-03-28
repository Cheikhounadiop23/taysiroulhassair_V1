from fastapi import APIRouter, Depends
from typing import Any
from app.db.dependencies import get_db
from app.schemas.club_join import ClubJoinCreate, ClubJoinResponse
from app.services.club_joins_service import create_club_join

router = APIRouter()

@router.post("", response_model=ClubJoinResponse)
def submit_club_join(req: ClubJoinCreate, db: Any = Depends(get_db)):
    result = create_club_join(db, req)
    return result
