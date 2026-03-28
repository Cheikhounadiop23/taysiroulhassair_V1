#!/usr/bin/env python3
"""Minimal backend API for contact and application submissions."""

from __future__ import annotations

import argparse
import json
import re
import secrets
import sqlite3
from datetime import datetime, timezone
from email.parser import BytesParser
from email.policy import default as email_policy_default
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any
from urllib.parse import parse_qs, urlparse

MAX_BODY_BYTES = 30 * 1024 * 1024
EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")
SAFE_FILENAME_RE = re.compile(r"[^a-zA-Z0-9._-]+")
ALLOWED_APPLICATION_STATUS = {"new", "reviewing", "pending_documents", "accepted", "rejected"}

BASE_DIR = Path(__file__).resolve().parent
DEFAULT_DB_PATH = BASE_DIR / "data" / "taysir.db"
DEFAULT_UPLOADS_DIR = BASE_DIR / "uploads" / "applications"


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


def generate_reference(prefix: str) -> str:
    year = datetime.now(timezone.utc).strftime("%Y")
    random_part = 1000 + secrets.randbelow(9000)
    return f"{prefix}-{year}-{random_part}"


def generate_contact_reference() -> str:
    stamp = datetime.now(timezone.utc).strftime("%Y%m%d")
    random_part = 1000 + secrets.randbelow(9000)
    return f"MSG-{stamp}-{random_part}"


def generate_application_reference() -> str:
    return generate_reference("DAN")


def generate_pre_registration_reference() -> str:
    return generate_reference("PRE")


def generate_club_join_reference() -> str:
    return generate_reference("CLB")


def normalize_text(value: Any) -> str:
    if value is None:
        return ""
    return str(value).strip()


def is_valid_email(value: str) -> bool:
    return bool(EMAIL_RE.match(value))


def parse_bool(value: Any) -> bool:
    if isinstance(value, bool):
        return value
    if value is None:
        return False
    return normalize_text(value).lower() in {"1", "true", "yes", "on", "oui"}


def parse_json_field(value: Any, default_value: Any) -> Any:
    text = normalize_text(value)
    if not text:
        return default_value
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        return default_value


def safe_filename(original_name: str) -> str:
    raw = Path(original_name).name
    cleaned = SAFE_FILENAME_RE.sub("_", raw).strip("._")
    return cleaned or "upload.bin"


def ensure_column(conn: sqlite3.Connection, table: str, column: str, ddl: str) -> None:
    columns = {row[1] for row in conn.execute(f"PRAGMA table_info({table})").fetchall()}
    if column not in columns:
        conn.execute(f"ALTER TABLE {table} ADD COLUMN {column} {ddl}")


def ensure_application_schema(conn: sqlite3.Connection) -> None:
    ensure_column(conn, "applications", "status", "TEXT NOT NULL DEFAULT 'new'")
    ensure_column(conn, "applications", "admin_note", "TEXT NOT NULL DEFAULT ''")
    ensure_column(conn, "applications", "files_json", "TEXT NOT NULL DEFAULT '[]'")
    ensure_column(conn, "applications", "updated_at", "TEXT")
    conn.execute("UPDATE applications SET updated_at = COALESCE(updated_at, created_at)")


def init_db(db_path: Path) -> None:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(db_path) as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS contacts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                reference TEXT NOT NULL UNIQUE,
                prenom TEXT NOT NULL,
                nom TEXT NOT NULL,
                email TEXT NOT NULL,
                telephone TEXT,
                objet TEXT NOT NULL,
                message TEXT NOT NULL,
                consent INTEGER NOT NULL,
                payload_json TEXT NOT NULL,
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS applications (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                reference TEXT NOT NULL UNIQUE,
                parcours TEXT NOT NULL,
                prenom TEXT NOT NULL,
                nom TEXT NOT NULL,
                email TEXT NOT NULL,
                telephone TEXT NOT NULL,
                rgpd_checked INTEGER NOT NULL,
                status TEXT NOT NULL DEFAULT 'new',
                admin_note TEXT NOT NULL DEFAULT '',
                files_json TEXT NOT NULL DEFAULT '[]',
                payload_json TEXT NOT NULL,
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS pre_registrations (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                reference TEXT NOT NULL UNIQUE,
                source_page TEXT NOT NULL,
                full_name TEXT NOT NULL,
                prenom TEXT,
                nom TEXT,
                email TEXT NOT NULL,
                telephone TEXT NOT NULL,
                programme TEXT NOT NULL,
                campus TEXT,
                internat TEXT,
                niveau_etudes TEXT,
                payload_json TEXT NOT NULL,
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS club_joins (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                reference TEXT NOT NULL UNIQUE,
                club TEXT NOT NULL,
                prenom TEXT NOT NULL,
                nom TEXT NOT NULL,
                email TEXT NOT NULL,
                whatsapp TEXT,
                annee_etudes TEXT,
                campus TEXT,
                motivations_json TEXT NOT NULL,
                competences TEXT,
                payload_json TEXT NOT NULL,
                created_at TEXT NOT NULL
            );
            """
        )
        ensure_application_schema(conn)
        conn.commit()


def validate_contact_payload(payload: dict[str, Any]) -> dict[str, str]:
    errors: dict[str, str] = {}
    prenom = normalize_text(payload.get("prenom"))
    nom = normalize_text(payload.get("nom"))
    email = normalize_text(payload.get("email"))
    objet = normalize_text(payload.get("objet"))
    message = normalize_text(payload.get("message"))
    consent = parse_bool(payload.get("consent"))

    if not prenom:
        errors["prenom"] = "Le prenom est requis."
    if not nom:
        errors["nom"] = "Le nom est requis."
    if not email:
        errors["email"] = "L email est requis."
    elif not is_valid_email(email):
        errors["email"] = "Format d email invalide."
    if not objet:
        errors["objet"] = "L objet est requis."
    if len(message) < 10:
        errors["message"] = "Le message doit contenir au moins 10 caracteres."
    if not consent:
        errors["consent"] = "Le consentement est obligatoire."
    return errors


def validate_application_payload(payload: dict[str, Any]) -> dict[str, str]:
    errors: dict[str, str] = {}
    parcours = normalize_text(payload.get("parcours"))
    prenom = normalize_text(payload.get("prenom"))
    nom = normalize_text(payload.get("nom"))
    email = normalize_text(payload.get("email"))
    telephone = normalize_text(payload.get("telephone"))
    motivation = normalize_text(payload.get("motivation"))
    rgpd_checked = parse_bool(payload.get("rgpdChecked"))

    if not parcours:
        errors["parcours"] = "Le parcours est requis."
    if not prenom:
        errors["prenom"] = "Le prenom est requis."
    if not nom:
        errors["nom"] = "Le nom est requis."
    if not email:
        errors["email"] = "L email est requis."
    elif not is_valid_email(email):
        errors["email"] = "Format d email invalide."
    if not telephone:
        errors["telephone"] = "Le telephone est requis."
    if len(motivation) < 20:
        errors["motivation"] = "La motivation doit contenir au moins 20 caracteres."
    if not rgpd_checked:
        errors["rgpdChecked"] = "Le consentement RGPD est obligatoire."
    return errors


def validate_pre_registration_payload(payload: dict[str, Any]) -> dict[str, str]:
    errors: dict[str, str] = {}
    source_page = normalize_text(payload.get("sourcePage"))
    full_name = normalize_text(payload.get("fullName"))
    prenom = normalize_text(payload.get("prenom"))
    nom = normalize_text(payload.get("nom"))
    email = normalize_text(payload.get("email"))
    telephone = normalize_text(payload.get("telephone"))
    programme = normalize_text(payload.get("programme"))

    if source_page not in {"daara", "programmes"}:
        errors["sourcePage"] = "La source du formulaire est invalide."
    if not full_name and not (prenom and nom):
        errors["fullName"] = "Le nom complet est requis."
    if not email:
        errors["email"] = "L email est requis."
    elif not is_valid_email(email):
        errors["email"] = "Format d email invalide."
    if not telephone:
        errors["telephone"] = "Le telephone est requis."
    if not programme:
        errors["programme"] = "Le programme souhaite est requis."
    return errors


def validate_club_join_payload(payload: dict[str, Any]) -> dict[str, str]:
    errors: dict[str, str] = {}
    club = normalize_text(payload.get("club"))
    prenom = normalize_text(payload.get("prenom"))
    nom = normalize_text(payload.get("nom"))
    email = normalize_text(payload.get("email"))
    annee_etudes = normalize_text(payload.get("anneeEtudes"))

    motivations = payload.get("motivations")
    if motivations is None:
        motivations = []
    if not isinstance(motivations, list):
        errors["motivations"] = "Les motivations doivent etre un tableau."
    elif len(motivations) == 0:
        errors["motivations"] = "Selectionnez au moins une motivation."

    if not club:
        errors["club"] = "Le club est requis."
    if not prenom:
        errors["prenom"] = "Le prenom est requis."
    if not nom:
        errors["nom"] = "Le nom est requis."
    if not email:
        errors["email"] = "L email est requis."
    elif not is_valid_email(email):
        errors["email"] = "Format d email invalide."
    if not annee_etudes:
        errors["anneeEtudes"] = "L annee d etudes est requise."
    return errors


def parse_multipart_form_data(content_type: str, body: bytes) -> tuple[dict[str, str], list[dict[str, Any]]]:
    raw_message = b"Content-Type: " + content_type.encode("utf-8", errors="ignore") + b"\r\nMIME-Version: 1.0\r\n\r\n" + body
    message = BytesParser(policy=email_policy_default).parsebytes(raw_message)
    if not message.is_multipart():
        raise ValueError("Payload multipart invalide.")

    fields: dict[str, str] = {}
    files: list[dict[str, Any]] = []

    for part in message.iter_parts():
        field_name = part.get_param("name", header="Content-Disposition")
        if not field_name:
            continue
        file_name = part.get_filename()
        payload = part.get_payload(decode=True) or b""

        if file_name:
            doc_key = field_name[5:] if field_name.startswith("file_") else field_name
            files.append({
                "field_name": field_name,
                "doc_key": doc_key,
                "filename": file_name,
                "content_type": part.get_content_type(),
                "data": payload,
            })
        else:
            charset = part.get_content_charset() or "utf-8"
            fields[field_name] = payload.decode(charset, errors="replace")

    return fields, files


def build_application_payload_from_multipart(fields: dict[str, str]) -> dict[str, Any]:
    return {
        "parcours": normalize_text(fields.get("parcours")),
        "prenom": normalize_text(fields.get("prenom")),
        "nom": normalize_text(fields.get("nom")),
        "dateNaissance": normalize_text(fields.get("dateNaissance")),
        "genre": normalize_text(fields.get("genre")),
        "nationalite": normalize_text(fields.get("nationalite")),
        "paysResidence": normalize_text(fields.get("paysResidence")),
        "email": normalize_text(fields.get("email")),
        "telephone": normalize_text(fields.get("telephone")),
        "telephoneParent": normalize_text(fields.get("telephoneParent")),
        "campus": normalize_text(fields.get("campus")),
        "diplome": normalize_text(fields.get("diplome")),
        "anneeDiplome": normalize_text(fields.get("anneeDiplome")),
        "motivation": normalize_text(fields.get("motivation")),
        "programmesSelectionnes": parse_json_field(fields.get("programmesSelectionnes"), []),
        "niveauxSelectionnes": parse_json_field(fields.get("niveauxSelectionnes"), {}),
        "sources": parse_json_field(fields.get("sources"), []),
        "uploadedDocs": parse_json_field(fields.get("uploadedDocs"), {}),
        "rgpdChecked": parse_bool(fields.get("rgpdChecked")),
        "submittedAtClient": normalize_text(fields.get("submittedAtClient")),
    }

def save_uploaded_files(uploads_root: Path, reference: str, files: list[dict[str, Any]]) -> list[dict[str, Any]]:
    dossier_dir = uploads_root / reference
    dossier_dir.mkdir(parents=True, exist_ok=True)

    saved_files: list[dict[str, Any]] = []
    for file_item in files:
        data = file_item.get("data") or b""
        if not isinstance(data, bytes) or len(data) == 0:
            continue

        original_name = safe_filename(normalize_text(file_item.get("filename")))
        doc_key = normalize_text(file_item.get("doc_key")) or "document"
        suffix = Path(original_name).suffix or ".bin"
        stored_name = f"{doc_key}-{secrets.token_hex(6)}{suffix}"
        target = dossier_dir / stored_name
        target.write_bytes(data)

        saved_files.append(
            {
                "docKey": doc_key,
                "fieldName": normalize_text(file_item.get("field_name")),
                "originalName": original_name,
                "storedName": stored_name,
                "contentType": normalize_text(file_item.get("content_type")),
                "size": len(data),
                "relativePath": str(Path(reference) / stored_name),
            }
        )

    return saved_files


def insert_contact(db_path: Path, payload: dict[str, Any]) -> dict[str, Any]:
    now = utc_now_iso()
    payload_json = json.dumps(payload, ensure_ascii=False)

    for _ in range(10):
        reference = generate_contact_reference()
        try:
            with sqlite3.connect(db_path) as conn:
                cursor = conn.execute(
                    """
                    INSERT INTO contacts (
                        reference, prenom, nom, email, telephone, objet, message,
                        consent, payload_json, created_at
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        reference,
                        normalize_text(payload.get("prenom")),
                        normalize_text(payload.get("nom")),
                        normalize_text(payload.get("email")),
                        normalize_text(payload.get("telephone")),
                        normalize_text(payload.get("objet")),
                        normalize_text(payload.get("message")),
                        int(parse_bool(payload.get("consent"))),
                        payload_json,
                        now,
                    ),
                )
                conn.commit()
                return {"id": cursor.lastrowid, "reference": reference, "createdAt": now}
        except sqlite3.IntegrityError:
            continue

    raise RuntimeError("Impossible de generer une reference de contact unique.")


def insert_application(
    db_path: Path,
    uploads_root: Path,
    payload: dict[str, Any],
    files: list[dict[str, Any]] | None = None,
) -> dict[str, Any]:
    now = utc_now_iso()
    files = files or []
    payload_json = json.dumps(payload, ensure_ascii=False)

    for _ in range(10):
        reference = generate_application_reference()
        saved_files = save_uploaded_files(uploads_root, reference, files)
        files_json = json.dumps(saved_files, ensure_ascii=False)

        try:
            with sqlite3.connect(db_path) as conn:
                cursor = conn.execute(
                    """
                    INSERT INTO applications (
                        reference, parcours, prenom, nom, email, telephone,
                        rgpd_checked, status, admin_note, files_json, payload_json,
                        created_at, updated_at
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        reference,
                        normalize_text(payload.get("parcours")),
                        normalize_text(payload.get("prenom")),
                        normalize_text(payload.get("nom")),
                        normalize_text(payload.get("email")),
                        normalize_text(payload.get("telephone")),
                        int(parse_bool(payload.get("rgpdChecked"))),
                        "new",
                        "",
                        files_json,
                        payload_json,
                        now,
                        now,
                    ),
                )
                conn.commit()
                return {
                    "id": cursor.lastrowid,
                    "reference": reference,
                    "createdAt": now,
                    "files": saved_files,
                }
        except sqlite3.IntegrityError:
            folder = uploads_root / reference
            if folder.exists():
                for child in folder.iterdir():
                    if child.is_file():
                        child.unlink(missing_ok=True)
                folder.rmdir()
            continue

    raise RuntimeError("Impossible de generer une reference de candidature unique.")


def insert_pre_registration(db_path: Path, payload: dict[str, Any]) -> dict[str, Any]:
    now = utc_now_iso()
    payload_json = json.dumps(payload, ensure_ascii=False)

    for _ in range(10):
        reference = generate_pre_registration_reference()
        try:
            with sqlite3.connect(db_path) as conn:
                cursor = conn.execute(
                    """
                    INSERT INTO pre_registrations (
                        reference, source_page, full_name, prenom, nom, email, telephone,
                        programme, campus, internat, niveau_etudes, payload_json, created_at
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        reference,
                        normalize_text(payload.get("sourcePage")),
                        normalize_text(payload.get("fullName")),
                        normalize_text(payload.get("prenom")),
                        normalize_text(payload.get("nom")),
                        normalize_text(payload.get("email")),
                        normalize_text(payload.get("telephone")),
                        normalize_text(payload.get("programme")),
                        normalize_text(payload.get("campus")),
                        normalize_text(payload.get("internat")),
                        normalize_text(payload.get("niveauEtudes")),
                        payload_json,
                        now,
                    ),
                )
                conn.commit()
                return {"id": cursor.lastrowid, "reference": reference, "createdAt": now}
        except sqlite3.IntegrityError:
            continue

    raise RuntimeError("Impossible de generer une reference de pre-inscription unique.")


def insert_club_join(db_path: Path, payload: dict[str, Any]) -> dict[str, Any]:
    now = utc_now_iso()
    payload_json = json.dumps(payload, ensure_ascii=False)
    motivations_json = json.dumps(payload.get("motivations") or [], ensure_ascii=False)

    for _ in range(10):
        reference = generate_club_join_reference()
        try:
            with sqlite3.connect(db_path) as conn:
                cursor = conn.execute(
                    """
                    INSERT INTO club_joins (
                        reference, club, prenom, nom, email, whatsapp, annee_etudes,
                        campus, motivations_json, competences, payload_json, created_at
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        reference,
                        normalize_text(payload.get("club")),
                        normalize_text(payload.get("prenom")),
                        normalize_text(payload.get("nom")),
                        normalize_text(payload.get("email")),
                        normalize_text(payload.get("whatsapp")),
                        normalize_text(payload.get("anneeEtudes")),
                        normalize_text(payload.get("campus")),
                        motivations_json,
                        normalize_text(payload.get("competences")),
                        payload_json,
                        now,
                    ),
                )
                conn.commit()
                return {"id": cursor.lastrowid, "reference": reference, "createdAt": now}
        except sqlite3.IntegrityError:
            continue

    raise RuntimeError("Impossible de generer une reference d adhesion club unique.")


class TaysirApiHandler(BaseHTTPRequestHandler):
    server_version = "TaysirApi/0.3"

    def _send_json(self, status: HTTPStatus, payload: dict[str, Any]) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status.value)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET,POST,OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, X-Admin-Token")
        self.end_headers()
        self.wfile.write(body)

    def _error(self, status: HTTPStatus, code: str, message: str, details: dict[str, Any] | None = None) -> None:
        payload: dict[str, Any] = {"error": {"code": code, "message": message}}
        if details:
            payload["error"]["details"] = details
        self._send_json(status, payload)

    def _read_request_body_bytes(self) -> bytes:
        content_length = self.headers.get("Content-Length")
        if not content_length:
            raise ValueError("Le corps de la requete est vide.")
        try:
            body_size = int(content_length)
        except ValueError as exc:
            raise ValueError("Content-Length invalide.") from exc

        if body_size <= 0:
            raise ValueError("Le corps de la requete est vide.")
        if body_size > MAX_BODY_BYTES:
            raise OverflowError("Le payload depasse la taille maximale autorisee.")
        return self.rfile.read(body_size)

    def _read_json_body(self) -> dict[str, Any]:
        raw = self._read_request_body_bytes()
        try:
            decoded = raw.decode("utf-8")
        except UnicodeDecodeError as exc:
            raise ValueError("Le corps doit etre encode en UTF-8.") from exc

        try:
            parsed = json.loads(decoded)
        except json.JSONDecodeError as exc:
            raise ValueError("JSON invalide.") from exc

        if not isinstance(parsed, dict):
            raise ValueError("Le JSON doit etre un objet.")
        return parsed

    def _read_multipart_body(self, content_type: str) -> tuple[dict[str, str], list[dict[str, Any]]]:
        body = self._read_request_body_bytes()
        return parse_multipart_form_data(content_type, body)

    def _is_admin_authorized(self, query: dict[str, list[str]]) -> bool:
        expected = normalize_text(self.server.admin_token)  # type: ignore[attr-defined]
        if not expected:
            return False
        header_token = normalize_text(self.headers.get("X-Admin-Token"))
        query_token = normalize_text((query.get("token") or [""])[0])
        token = header_token or query_token
        return secrets.compare_digest(token, expected)

    def _require_admin(self, query: dict[str, list[str]]) -> bool:
        if self._is_admin_authorized(query):
            return True
        self._error(HTTPStatus.UNAUTHORIZED, "unauthorized", "Token admin invalide ou manquant.")
        return False

    def do_OPTIONS(self) -> None:  # noqa: N802
        path = urlparse(self.path).path
        if path.startswith("/api/"):
            self.send_response(HTTPStatus.NO_CONTENT.value)
            self.send_header("Access-Control-Allow-Origin", "*")
            self.send_header("Access-Control-Allow-Methods", "GET,POST,OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type, X-Admin-Token")
            self.end_headers()
            return
        self._error(HTTPStatus.NOT_FOUND, "not_found", "Route introuvable.")

    def do_GET(self) -> None:  # noqa: N802
        parsed = urlparse(self.path)
        path = parsed.path
        query = parse_qs(parsed.query)
        db_path = self.server.db_path  # type: ignore[attr-defined]

        if path == "/api/health":
            self._send_json(HTTPStatus.OK, {"status": "ok", "service": "taysir-backend", "time": utc_now_iso()})
            return

        if path == "/api/admin/dossiers":
            if not self._require_admin(query):
                return

            limit_raw = normalize_text((query.get("limit") or ["50"])[0])
            offset_raw = normalize_text((query.get("offset") or ["0"])[0])
            try:
                limit = max(1, min(200, int(limit_raw)))
            except ValueError:
                limit = 50
            try:
                offset = max(0, int(offset_raw))
            except ValueError:
                offset = 0

            with sqlite3.connect(db_path) as conn:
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

            items: list[dict[str, Any]] = []
            for row in rows:
                files_list = parse_json_field(row[9], [])
                if not isinstance(files_list, list):
                    files_list = []
                items.append(
                    {
                        "reference": row[0],
                        "parcours": row[1],
                        "prenom": row[2],
                        "nom": row[3],
                        "fullName": f"{row[2]} {row[3]}".strip(),
                        "email": row[4],
                        "telephone": row[5],
                        "status": row[6],
                        "createdAt": row[7],
                        "updatedAt": row[8],
                        "fileCount": len(files_list),
                    }
                )

            self._send_json(HTTPStatus.OK, {"ok": True, "count": len(items), "limit": limit, "offset": offset, "items": items})
            return

        if path.startswith("/api/admin/dossiers/"):
            if not self._require_admin(query):
                return

            reference = path.removeprefix("/api/admin/dossiers/").strip()
            if not reference:
                self._error(HTTPStatus.NOT_FOUND, "not_found", "Dossier introuvable.")
                return

            with sqlite3.connect(db_path) as conn:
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
                self._error(HTTPStatus.NOT_FOUND, "not_found", "Dossier introuvable.")
                return

            files_list = parse_json_field(row[9], [])
            if not isinstance(files_list, list):
                files_list = []
            payload = parse_json_field(row[10], {})
            if not isinstance(payload, dict):
                payload = {}

            self._send_json(
                HTTPStatus.OK,
                {
                    "ok": True,
                    "item": {
                        "reference": row[0],
                        "parcours": row[1],
                        "prenom": row[2],
                        "nom": row[3],
                        "fullName": f"{row[2]} {row[3]}".strip(),
                        "email": row[4],
                        "telephone": row[5],
                        "rgpdChecked": bool(row[6]),
                        "status": row[7],
                        "adminNote": row[8] or "",
                        "files": files_list,
                        "payload": payload,
                        "createdAt": row[11],
                        "updatedAt": row[12],
                    },
                },
            )
            return

        self._error(HTTPStatus.NOT_FOUND, "not_found", "Route introuvable.")

    def do_POST(self) -> None:  # noqa: N802
        parsed = urlparse(self.path)
        path = parsed.path
        query = parse_qs(parsed.query)
        db_path = self.server.db_path  # type: ignore[attr-defined]
        uploads_root = self.server.uploads_root  # type: ignore[attr-defined]
        content_type_header = normalize_text(self.headers.get("Content-Type"))
        content_type = content_type_header.lower()

        status_match = re.fullmatch(r"/api/admin/dossiers/([^/]+)/status", path)
        if status_match:
            if not self._require_admin(query):
                return

            reference = status_match.group(1)
            try:
                payload = self._read_json_body()
            except OverflowError as exc:
                self._error(HTTPStatus.REQUEST_ENTITY_TOO_LARGE, "payload_too_large", str(exc))
                return
            except ValueError as exc:
                self._error(HTTPStatus.BAD_REQUEST, "bad_request", str(exc))
                return

            new_status = normalize_text(payload.get("status")).lower()
            note = normalize_text(payload.get("note"))
            if new_status not in ALLOWED_APPLICATION_STATUS:
                self._error(
                    HTTPStatus.UNPROCESSABLE_ENTITY,
                    "validation_error",
                    "Statut dossier invalide.",
                    details={"status": f"Valeurs autorisees: {sorted(ALLOWED_APPLICATION_STATUS)}"},
                )
                return

            now = utc_now_iso()
            with sqlite3.connect(db_path) as conn:
                cursor = conn.execute(
                    """
                    UPDATE applications
                    SET status = ?, admin_note = ?, updated_at = ?
                    WHERE reference = ?
                    """,
                    (new_status, note, now, reference),
                )
                conn.commit()

            if cursor.rowcount == 0:
                self._error(HTTPStatus.NOT_FOUND, "not_found", "Dossier introuvable.")
                return

            self._send_json(HTTPStatus.OK, {"ok": True, "reference": reference, "status": new_status, "updatedAt": now})
            return

        if path == "/api/applications":
            if content_type.startswith("multipart/form-data"):
                try:
                    fields, files = self._read_multipart_body(content_type_header)
                except OverflowError as exc:
                    self._error(HTTPStatus.REQUEST_ENTITY_TOO_LARGE, "payload_too_large", str(exc))
                    return
                except ValueError as exc:
                    self._error(HTTPStatus.BAD_REQUEST, "bad_request", str(exc))
                    return

                payload = build_application_payload_from_multipart(fields)
            else:
                try:
                    payload = self._read_json_body()
                except OverflowError as exc:
                    self._error(HTTPStatus.REQUEST_ENTITY_TOO_LARGE, "payload_too_large", str(exc))
                    return
                except ValueError as exc:
                    self._error(HTTPStatus.BAD_REQUEST, "bad_request", str(exc))
                    return
                files = []

            validation_errors = validate_application_payload(payload)
            if validation_errors:
                self._error(
                    HTTPStatus.UNPROCESSABLE_ENTITY,
                    "validation_error",
                    "Donnees de candidature invalides.",
                    details=validation_errors,
                )
                return

            try:
                record = insert_application(db_path, uploads_root, payload, files)
            except RuntimeError as exc:
                self._error(HTTPStatus.INTERNAL_SERVER_ERROR, "server_error", str(exc))
                return

            self._send_json(
                HTTPStatus.CREATED,
                {
                    "ok": True,
                    "type": "application",
                    "id": record["id"],
                    "reference": record["reference"],
                    "createdAt": record["createdAt"],
                    "files": record["files"],
                },
            )
            return

        if path == "/api/contacts":
            validator = validate_contact_payload
            inserter = insert_contact
            label = "contact"
            error_message = "Donnees de contact invalides."
        elif path == "/api/pre-registrations":
            validator = validate_pre_registration_payload
            inserter = insert_pre_registration
            label = "pre_registration"
            error_message = "Donnees de pre-inscription invalides."
        elif path == "/api/club-joins":
            validator = validate_club_join_payload
            inserter = insert_club_join
            label = "club_join"
            error_message = "Donnees d adhesion invalides."
        else:
            self._error(HTTPStatus.NOT_FOUND, "not_found", "Route introuvable.")
            return

        try:
            payload = self._read_json_body()
        except OverflowError as exc:
            self._error(HTTPStatus.REQUEST_ENTITY_TOO_LARGE, "payload_too_large", str(exc))
            return
        except ValueError as exc:
            self._error(HTTPStatus.BAD_REQUEST, "bad_request", str(exc))
            return

        validation_errors = validator(payload)
        if validation_errors:
            self._error(HTTPStatus.UNPROCESSABLE_ENTITY, "validation_error", error_message, details=validation_errors)
            return

        try:
            record = inserter(db_path, payload)
        except RuntimeError as exc:
            self._error(HTTPStatus.INTERNAL_SERVER_ERROR, "server_error", str(exc))
            return

        self._send_json(
            HTTPStatus.CREATED,
            {
                "ok": True,
                "type": label,
                "id": record["id"],
                "reference": record["reference"],
                "createdAt": record["createdAt"],
            },
        )


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Taysir backend API server")
    parser.add_argument("--host", default="127.0.0.1", help="Bind host (default: 127.0.0.1)")
    parser.add_argument("--port", default=8000, type=int, help="Bind port (default: 8000)")
    parser.add_argument("--db", default=str(DEFAULT_DB_PATH), help="Path to SQLite database file")
    parser.add_argument("--uploads-dir", default=str(DEFAULT_UPLOADS_DIR), help="Directory where uploaded files are stored")
    parser.add_argument("--admin-token", default="taysir-admin", help="Admin token for /api/admin/* endpoints")
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    db_path = Path(args.db).expanduser().resolve()
    uploads_root = Path(args.uploads_dir).expanduser().resolve()
    uploads_root.mkdir(parents=True, exist_ok=True)
    init_db(db_path)

    server = ThreadingHTTPServer((args.host, args.port), TaysirApiHandler)
    server.db_path = db_path  # type: ignore[attr-defined]
    server.uploads_root = uploads_root  # type: ignore[attr-defined]
    server.admin_token = args.admin_token  # type: ignore[attr-defined]

    print(f"[taysir-backend] API running on http://{args.host}:{args.port}")
    print(f"[taysir-backend] SQLite database: {db_path}")
    print(f"[taysir-backend] Uploads directory: {uploads_root}")
    print("[taysir-backend] Admin endpoint token configured via --admin-token")

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n[taysir-backend] Stopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
