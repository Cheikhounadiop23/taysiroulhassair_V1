import sqlite3
import json
import secrets
from datetime import datetime, timezone
from fastapi import UploadFile
from sqlalchemy.orm import Session
from app.schemas.application import ApplicationCreate
from app.models.application import Application
from app.core.config import settings
from app.services.upload_service import process_uploaded_files

def utc_now_iso() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()

def generate_reference() -> str:
    year = datetime.now(timezone.utc).strftime("%Y")
    random_part = 1000 + secrets.randbelow(9000)
    return f"APP-{year}-{random_part}"

def create_application_raw(conn: sqlite3.Connection, req: ApplicationCreate, files: list[UploadFile] | None = None) -> dict:
    now = utc_now_iso()
    payload_json = req.model_dump_json()

    for _ in range(10):
        reference = generate_reference()
        
        # Upload vers le Cloud (plus de stockage local)
        saved_files = process_uploaded_files(reference, files or [])
        files_json = json.dumps(saved_files, ensure_ascii=False)

        try:
            cursor = conn.execute(
                """
                INSERT INTO applications (
                    reference, parcours, prenom, nom, email, telephone,
                    rgpd_checked, status, admin_note, files_json, payload_json,
                    created_at, updated_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    reference, req.parcours, req.prenom, req.nom, req.email, req.telephone,
                    1 if req.rgpdChecked else 0, "new", "", files_json, payload_json, now, now
                )
            )
            conn.commit()
            return {"id": cursor.lastrowid, "reference": reference, "createdAt": now, "files": saved_files}
        except sqlite3.IntegrityError:
            continue
            
    raise RuntimeError("Impossible de générer une référence de candidature unique (Raw).")

def create_application_orm(db: Session, req: ApplicationCreate, files: list[UploadFile] | None = None) -> dict:
    now = utc_now_iso()
    payload_json = req.model_dump_json()

    for _ in range(10):
        reference = generate_reference()
        if db.query(Application).filter(Application.reference == reference).first():
            continue

        # Upload vers le Cloud (plus de stockage local)
        saved_files = process_uploaded_files(reference, files or [])
        files_json = json.dumps(saved_files, ensure_ascii=False)

        db_item = Application(
            reference=reference,
            parcours=req.parcours,
            prenom=req.prenom,
            nom=req.nom,
            email=req.email,
            telephone=req.telephone,
            rgpd_checked=req.rgpdChecked,
            status="new",
            admin_note="",
            files_json=files_json,
            payload_json=payload_json,
            created_at=now,
            updated_at=now
        )
        try:
            db.add(db_item)
            db.commit()
            db.refresh(db_item)
            return {"id": db_item.id, "reference": db_item.reference, "createdAt": db_item.created_at, "files": saved_files}
        except Exception:
            db.rollback()
            continue

    raise RuntimeError("Impossible de générer une référence de candidature unique (ORM).")

def create_application(db_session, req: ApplicationCreate, files: list[UploadFile] | None = None) -> dict:
    if settings.USE_SQLITE:
        return create_application_raw(db_session, req, files)
    else:
        return create_application_orm(db_session, req, files)
