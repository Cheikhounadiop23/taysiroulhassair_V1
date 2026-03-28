import sqlite3
import json
import secrets
from datetime import datetime, timezone
from sqlalchemy.orm import Session
from app.schemas.contact import ContactCreate
from app.models.contact import Contact
from app.core.config import settings

def utc_now_iso() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()

def generate_reference() -> str:
    stamp = datetime.now(timezone.utc).strftime("%Y%m%d")
    random_part = 1000 + secrets.randbelow(9000)
    return f"MSG-{stamp}-{random_part}"

def create_contact_raw(conn: sqlite3.Connection, contact: ContactCreate) -> dict:
    now = utc_now_iso()
    payload_json = contact.model_dump_json()

    for _ in range(10):
        reference = generate_reference()
        try:
            cursor = conn.execute(
                """
                INSERT INTO contacts (
                    reference, prenom, nom, email, telephone, objet, message,
                    consent, payload_json, created_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    reference,
                    contact.prenom,
                    contact.nom,
                    contact.email,
                    contact.telephone or "",
                    contact.objet,
                    contact.message,
                    1 if contact.consent else 0,
                    payload_json,
                    now,
                ),
            )
            conn.commit()
            return {"id": cursor.lastrowid, "reference": reference, "createdAt": now}
        except sqlite3.IntegrityError:
            continue

    raise RuntimeError("Impossible de generer une reference de contact unique.")

def create_contact_orm(db: Session, contact: ContactCreate) -> dict:
    now = utc_now_iso()
    payload_json = contact.model_dump_json()

    for _ in range(10):
        reference = generate_reference()
        
        existing = db.query(Contact).filter(Contact.reference == reference).first()
        if existing:
            continue
            
        db_contact = Contact(
            reference=reference,
            prenom=contact.prenom,
            nom=contact.nom,
            email=contact.email,
            telephone=contact.telephone or "",
            objet=contact.objet,
            message=contact.message,
            consent=contact.consent,
            payload_json=payload_json,
            created_at=now
        )
        try:
            db.add(db_contact)
            db.commit()
            db.refresh(db_contact)
            return {"id": db_contact.id, "reference": db_contact.reference, "createdAt": db_contact.created_at}
        except Exception:
            db.rollback()
            continue

    raise RuntimeError("Impossible de generer une reference ORM de contact.")

def create_contact(db_session, contact: ContactCreate) -> dict:
    if settings.USE_SQLITE:
        return create_contact_raw(db_session, contact)
    else:
        return create_contact_orm(db_session, contact)
