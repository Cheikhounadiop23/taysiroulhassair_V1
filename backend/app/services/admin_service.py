import sqlite3
import json
from datetime import datetime, timezone
from sqlalchemy.orm import Session
from app.models.application import Application
from app.core.config import settings
from app.services.upload_service import extract_public_id, delete_file_from_cloud

def utc_now_iso() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()

def get_dossiers_raw(conn: sqlite3.Connection, limit: int = 50, offset: int = 0) -> list[dict]:
    rows = conn.execute(
        """
        SELECT reference, parcours, prenom, nom, email, telephone,
               status, created_at, updated_at, files_json
        FROM applications
        ORDER BY created_at DESC
        LIMIT ? OFFSET ?
        """,
        (limit, offset),
    ).fetchall()
    
    items = []
    for row in rows:
        files = json.loads(row["files_json"]) if row["files_json"] else []
        items.append({
            "reference": row["reference"], "parcours": row["parcours"], "prenom": row["prenom"], "nom": row["nom"],
            "fullName": f"{row['prenom']} {row['nom']}".strip(), "email": row["email"], "telephone": row["telephone"],
            "status": row["status"], "createdAt": row["created_at"], "updatedAt": row["updated_at"], "fileCount": len(files)
        })
    return items

def get_dossier_by_reference_raw(conn: sqlite3.Connection, reference: str) -> dict | None:
    row = conn.execute(
        """
        SELECT reference, parcours, prenom, nom, email, telephone,
               rgpd_checked, status, admin_note, files_json,
               payload_json, created_at, updated_at
        FROM applications
        WHERE reference = ?
        """,
        (reference,),
    ).fetchone()

    if not row:
        return None

    files_list = json.loads(row["files_json"]) if row["files_json"] else []
    payload = json.loads(row["payload_json"]) if row["payload_json"] else {}

    return {
        "reference": row["reference"], "parcours": row["parcours"], "prenom": row["prenom"], "nom": row["nom"],
        "fullName": f"{row['prenom']} {row['nom']}".strip(), "email": row["email"], "telephone": row["telephone"],
        "rgpdChecked": bool(row["rgpd_checked"]), "status": row["status"], "adminNote": row["admin_note"] or "",
        "files": files_list, "payload": payload, "createdAt": row["created_at"], "updatedAt": row["updated_at"]
    }

def update_dossier_status_raw(conn: sqlite3.Connection, reference: str, new_status: str, note: str) -> bool:
    now = utc_now_iso()
    cursor = conn.execute(
        """
        UPDATE applications
        SET status = ?, admin_note = ?, updated_at = ?
        WHERE reference = ?
        """,
        (new_status, note, now, reference),
    )
    conn.commit()
    return cursor.rowcount > 0

def delete_dossier_raw(conn: sqlite3.Connection, reference: str) -> bool:
    cursor = conn.execute(
        "DELETE FROM applications WHERE reference = ?",
        (reference,)
    )
    conn.commit()
    return cursor.rowcount > 0


def get_dossiers_orm(db: Session, limit: int = 50, offset: int = 0) -> list[dict]:
    rows = db.query(Application).order_by(Application.created_at.desc()).limit(limit).offset(offset).all()
    items = []
    for row in rows:
        files = json.loads(row.files_json) if row.files_json else []
        items.append({
            "reference": row.reference, "parcours": row.parcours, "prenom": row.prenom, "nom": row.nom,
            "fullName": f"{row.prenom} {row.nom}".strip(), "email": row.email, "telephone": row.telephone,
            "status": row.status, "createdAt": row.created_at, "updatedAt": row.updated_at, "fileCount": len(files)
        })
    return items

def get_dossier_by_reference_orm(db: Session, reference: str) -> dict | None:
    row = db.query(Application).filter(Application.reference == reference).first()
    if not row:
        return None
    files_list = json.loads(row.files_json) if row.files_json else []
    payload = json.loads(row.payload_json) if row.payload_json else {}

    return {
        "reference": row.reference, "parcours": row.parcours, "prenom": row.prenom, "nom": row.nom,
        "fullName": f"{row.prenom} {row.nom}".strip(), "email": row.email, "telephone": row.telephone,
        "rgpdChecked": row.rgpd_checked, "status": row.status, "adminNote": row.admin_note or "",
        "files": files_list, "payload": payload, "createdAt": row.created_at, "updatedAt": row.updated_at
    }

def update_dossier_status_orm(db: Session, reference: str, new_status: str, note: str) -> bool:
    now = utc_now_iso()
    row = db.query(Application).filter(Application.reference == reference).first()
    if not row:
        return False
    row.status = new_status
    row.admin_note = note
    row.updated_at = now
    db.commit()
    return True

def delete_dossier_orm(db: Session, reference: str) -> bool:
    row = db.query(Application).filter(Application.reference == reference).first()
    if not row:
        return False
    db.delete(row)
    db.commit()
    return True


def get_dossiers(db, limit: int = 50, offset: int = 0) -> list[dict]:
    if settings.USE_SQLITE:
        return get_dossiers_raw(db, limit, offset)
    return get_dossiers_orm(db, limit, offset)

def get_dossier_by_reference(db, reference: str) -> dict | None:
    if settings.USE_SQLITE:
        return get_dossier_by_reference_raw(db, reference)
    return get_dossier_by_reference_orm(db, reference)

def update_dossier_status(db, reference: str, new_status: str, note: str) -> bool:
    if settings.USE_SQLITE:
        return update_dossier_status_raw(db, reference, new_status, note)
    return update_dossier_status_orm(db, reference, new_status, note)

def delete_dossier_with_files(db, reference: str) -> bool:
    # 1. Recuperer le dossier pour avoir les files
    dossier = get_dossier_by_reference(db, reference)
    if not dossier:
        return False

    # 2. Supprimer chaque fichier de Cloudinary
    files = dossier.get("files", [])
    for f_info in files:
        url = f_info.get("fileUrl")
        if url:
            public_id = extract_public_id(url)
            if public_id:
                delete_file_from_cloud(public_id)

    # 3. Supprimer de la base de donnees
    if settings.USE_SQLITE:
        return delete_dossier_raw(db, reference)
    return delete_dossier_orm(db, reference)
