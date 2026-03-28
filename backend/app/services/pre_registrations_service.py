import sqlite3
import json
import secrets
from datetime import datetime, timezone
from sqlalchemy.orm import Session
from app.schemas.pre_registration import PreRegistrationCreate
from app.models.pre_registration import PreRegistration
from app.core.config import settings

def utc_now_iso() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()

def generate_reference() -> str:
    year = datetime.now(timezone.utc).strftime("%Y")
    random_part = 1000 + secrets.randbelow(9000)
    return f"PRE-{year}-{random_part}"

def create_pre_registration_raw(conn: sqlite3.Connection, req: PreRegistrationCreate) -> dict:
    now = utc_now_iso()
    payload_json = req.model_dump_json()

    for _ in range(10):
        reference = generate_reference()
        try:
            cursor = conn.execute(
                """
                INSERT INTO pre_registrations (
                    reference, source_page, full_name, prenom, nom, email, telephone,
                    programme, campus, internat, niveau_etudes, payload_json, created_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    reference, req.sourcePage, req.fullName or "", req.prenom or "", req.nom or "",
                    req.email, req.telephone, req.programme, req.campus or "", req.internat or "",
                    req.niveauEtudes or "", payload_json, now,
                ),
            )
            conn.commit()
            return {"id": cursor.lastrowid, "reference": reference, "createdAt": now}
        except sqlite3.IntegrityError:
            continue
    raise RuntimeError("Impossible de generer une reference de pre-inscription.")

def create_pre_registration_orm(db: Session, req: PreRegistrationCreate) -> dict:
    now = utc_now_iso()
    payload_json = req.model_dump_json()

    for _ in range(10):
        reference = generate_reference()
        
        if db.query(PreRegistration).filter(PreRegistration.reference == reference).first():
            continue
            
        db_item = PreRegistration(
            reference=reference,
            source_page=req.sourcePage,
            full_name=req.fullName or "",
            prenom=req.prenom or "",
            nom=req.nom or "",
            email=req.email,
            telephone=req.telephone,
            programme=req.programme,
            campus=req.campus or "",
            internat=req.internat or "",
            niveau_etudes=req.niveauEtudes or "",
            payload_json=payload_json,
            created_at=now
        )
        try:
            db.add(db_item)
            db.commit()
            db.refresh(db_item)
            return {"id": db_item.id, "reference": db_item.reference, "createdAt": db_item.created_at}
        except Exception:
            db.rollback()
            continue

    raise RuntimeError("Impossible de generer une reference de pre-inscription unique (ORM).")

def create_pre_registration(db_session, req: PreRegistrationCreate) -> dict:
    if settings.USE_SQLITE:
        return create_pre_registration_raw(db_session, req)
    else:
        return create_pre_registration_orm(db_session, req)
