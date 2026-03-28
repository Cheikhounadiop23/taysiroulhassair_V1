import sqlite3
import json
import secrets
from datetime import datetime, timezone
from sqlalchemy.orm import Session
from app.schemas.club_join import ClubJoinCreate
from app.models.club_join import ClubJoin
from app.core.config import settings

def utc_now_iso() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()

def generate_reference() -> str:
    year = datetime.now(timezone.utc).strftime("%Y")
    random_part = 1000 + secrets.randbelow(9000)
    return f"CLB-{year}-{random_part}"

def create_club_join_raw(conn: sqlite3.Connection, req: ClubJoinCreate) -> dict:
    now = utc_now_iso()
    payload_json = req.model_dump_json()
    motivations_json = json.dumps(req.motivations)

    for _ in range(10):
        reference = generate_reference()
        try:
            cursor = conn.execute(
                """
                INSERT INTO club_joins (
                    reference, club, prenom, nom, email, whatsapp, annee_etudes,
                    campus, motivations_json, competences, payload_json, created_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    reference, req.club, req.prenom, req.nom, req.email, req.whatsapp or "",
                    req.anneeEtudes, req.campus or "", motivations_json, req.competences or "",
                    payload_json, now,
                ),
            )
            conn.commit()
            return {"id": cursor.lastrowid, "reference": reference, "createdAt": now}
        except sqlite3.IntegrityError:
            continue
    raise RuntimeError("Impossible de generer une reference d adhesion.")

def create_club_join_orm(db: Session, req: ClubJoinCreate) -> dict:
    now = utc_now_iso()
    payload_json = req.model_dump_json()
    motivations_json = json.dumps(req.motivations)

    for _ in range(10):
        reference = generate_reference()
        if db.query(ClubJoin).filter(ClubJoin.reference == reference).first():
            continue
            
        db_item = ClubJoin(
            reference=reference,
            club=req.club,
            prenom=req.prenom,
            nom=req.nom,
            email=req.email,
            whatsapp=req.whatsapp or "",
            annee_etudes=req.anneeEtudes,
            campus=req.campus or "",
            motivations_json=motivations_json,
            competences=req.competences or "",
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
    raise RuntimeError("Impossible de generer une reference ORM.")

def create_club_join(db_session, req: ClubJoinCreate) -> dict:
    if settings.USE_SQLITE:
        return create_club_join_raw(db_session, req)
    else:
        return create_club_join_orm(db_session, req)
