from fastapi import APIRouter, Depends, Request, HTTPException, UploadFile, BackgroundTasks
from typing import List, Any
import json
from app.db.dependencies import get_db
from app.schemas.application import ApplicationCreate, ApplicationResponse
from app.services.applications_service import create_application
from app.services.email_service import send_candidate_confirmation, send_admin_notification

router = APIRouter()

def parse_bool(v):
    if isinstance(v, bool): return v
    if v is None: return False
    return str(v).strip().lower() in {"1", "true", "yes", "on", "oui"}

from app.core.limiter import limiter

@router.post("", response_model=ApplicationResponse)
@limiter.limit("5/minute")
async def submit_application(request: Request, background_tasks: BackgroundTasks, db: Any = Depends(get_db)):
    content_type = request.headers.get("Content-Type", "").lower()
    files: List[UploadFile] = []
    
    if "multipart/form-data" in content_type:
        form = await request.form()
        fields = {}
        for key, value in form.multi_items():
            if isinstance(value, UploadFile):
                if value.filename:
                    files.append(value)
            else:
                fields[key] = value

        try:
            req_data = {
                "parcours": fields.get("parcours", ""),
                "prenom": fields.get("prenom", ""),
                "nom": fields.get("nom", ""),
                "email": fields.get("email", ""),
                "telephone": fields.get("telephone", ""),
                "motivation": fields.get("motivation", ""),
                "rgpdChecked": parse_bool(fields.get("rgpdChecked")),
                "dateNaissance": fields.get("dateNaissance"),
                "genre": fields.get("genre"),
                "nationalite": fields.get("nationalite"),
                "paysResidence": fields.get("paysResidence"),
                "telephoneParent": fields.get("telephoneParent"),
                "campus": fields.get("campus"),
                "diplome": fields.get("diplome"),
                "anneeDiplome": fields.get("anneeDiplome"),
                "programmesSelectionnes": json.loads(fields.get("programmesSelectionnes", "[]")),
                "niveauxSelectionnes": json.loads(fields.get("niveauxSelectionnes", "{}")),
                "sources": json.loads(fields.get("sources", "[]")),
                "uploadedDocs": json.loads(fields.get("uploadedDocs", "{}")),
                "submittedAtClient": fields.get("submittedAtClient"),
            }
        except json.JSONDecodeError:
            raise HTTPException(status_code=400, detail="JSON invalide dans le payload multipart")
            
        app_req = ApplicationCreate(**req_data)
        
    else:
        try:
            body = await request.json()
        except Exception:
            raise HTTPException(status_code=400, detail="Corps de requête invalide")
        app_req = ApplicationCreate(**body)
    
    try:
        result = create_application(db, app_req, files if files else None)
        
        # Envoi asynchrone des emails (ne bloque pas la réponse HTTP)
        if result and "reference" in result:
            background_tasks.add_task(send_candidate_confirmation, app_req.email, app_req.prenom, result["reference"])
            background_tasks.add_task(send_admin_notification, result)
            
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
