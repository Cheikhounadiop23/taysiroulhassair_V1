from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel
from typing import Any
from app.db.dependencies import get_db
from app.api.deps import get_current_admin_user
from app.services.admin_service import get_dossiers, get_dossier_by_reference, update_dossier_status, delete_dossier_with_files
from app.models.user import User

router = APIRouter()

class StatusUpdate(BaseModel):
    status: str
    note: str = ""

@router.get("/dossiers")
def list_dossiers(
    limit: int = 50, 
    offset: int = 0, 
    db: Any = Depends(get_db), 
    current_user: User = Depends(get_current_admin_user)
):
    items = get_dossiers(db, limit, offset)
    return {"ok": True, "count": len(items), "limit": limit, "offset": offset, "items": items}

@router.get("/dossiers/{reference}")
def get_dossier(
    reference: str, 
    db: Any = Depends(get_db), 
    current_user: User = Depends(get_current_admin_user)
):
    dossier = get_dossier_by_reference(db, reference)
    if not dossier:
        raise HTTPException(status_code=404, detail="Dossier introuvable")
    return {"ok": True, "item": dossier}

@router.post("/dossiers/{reference}/status")
def update_status(
    reference: str, 
    payload: StatusUpdate, 
    db: Any = Depends(get_db), 
    current_user: User = Depends(get_current_admin_user)
):
    ALLOWED_STATUS = {"new", "reviewing", "pending_documents", "accepted", "rejected"}
    if payload.status.lower() not in ALLOWED_STATUS:
         raise HTTPException(status_code=422, detail={"error": {"code": "validation_error", "message": "Statut dossier invalide.", "details": {"status": f"Valeurs autorisees: {sorted(ALLOWED_STATUS)}" }}})
    
    success = update_dossier_status(db, reference, payload.status.lower(), payload.note)
    if not success:
         raise HTTPException(status_code=404, detail="Dossier introuvable")
    return {"ok": True, "message": "Statut mis à jour"}

@router.delete("/dossiers/{reference}")
def delete_dossier(
    reference: str,
    db: Any = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    success = delete_dossier_with_files(db, reference)
    if not success:
        raise HTTPException(status_code=404, detail="Dossier introuvable")
    return {"ok": True, "message": "Dossier et fichiers supprimés définitivement"}
