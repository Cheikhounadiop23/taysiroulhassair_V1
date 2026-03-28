import sqlite3
from typing import Generator
from app.core.config import settings

def get_db() -> Generator[sqlite3.Connection, None, None]:
    """Dependency pour obtenir une connexion à la DB SQLite"""
    conn = sqlite3.connect(settings.DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row  # Pour accéder par le nom de la colonne
    try:
        yield conn
    finally:
        conn.close()

def init_db() -> None:
    """
    Initialise la base de données en fonction du mode choisi dans settings.
    Gère la création du fichier SQLite (Raw) ET des tables ORM (SQLAlchemy).
    """
    # 1. Toujours s'assurer du dossier data pour SQLite (même si pas utilisé, pour éviter erreurs import)
    settings.DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    
    # 2. Initialisation SQLite Raw (Ancien système / Transition)
    with sqlite3.connect(settings.DB_PATH) as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS contacts (id INTEGER PRIMARY KEY AUTOINCREMENT, reference TEXT NOT NULL UNIQUE, prenom TEXT NOT NULL, nom TEXT NOT NULL, email TEXT NOT NULL, telephone TEXT, objet TEXT NOT NULL, message TEXT NOT NULL, consent INTEGER NOT NULL, payload_json TEXT NOT NULL, created_at TEXT NOT NULL);
            CREATE TABLE IF NOT EXISTS applications (id INTEGER PRIMARY KEY AUTOINCREMENT, reference TEXT NOT NULL UNIQUE, parcours TEXT NOT NULL, prenom TEXT NOT NULL, nom TEXT NOT NULL, email TEXT NOT NULL, telephone TEXT NOT NULL, rgpd_checked INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'new', admin_note TEXT NOT NULL DEFAULT '', files_json TEXT NOT NULL DEFAULT '[]', payload_json TEXT NOT NULL, created_at TEXT NOT NULL, updated_at TEXT NOT NULL);
            CREATE TABLE IF NOT EXISTS pre_registrations (id INTEGER PRIMARY KEY AUTOINCREMENT, reference TEXT NOT NULL UNIQUE, source_page TEXT NOT NULL, full_name TEXT NOT NULL, prenom TEXT, nom TEXT, email TEXT NOT NULL, telephone TEXT NOT NULL, programme TEXT NOT NULL, campus TEXT, internat TEXT, niveau_etudes TEXT, payload_json TEXT NOT NULL, created_at TEXT NOT NULL);
            CREATE TABLE IF NOT EXISTS club_joins (id INTEGER PRIMARY KEY AUTOINCREMENT, reference TEXT NOT NULL UNIQUE, club TEXT NOT NULL, prenom TEXT NOT NULL, nom TEXT NOT NULL, email TEXT NOT NULL, whatsapp TEXT, annee_etudes TEXT, campus TEXT, motivations_json TEXT NOT NULL, competences TEXT, payload_json TEXT NOT NULL, created_at TEXT NOT NULL);
            """
        )
        def ensure_column(table: str, column: str, ddl: str) -> None:
            columns = {row[1] for row in conn.execute(f"PRAGMA table_info({table})").fetchall()}
            if column not in columns:
                conn.execute(f"ALTER TABLE {table} ADD COLUMN {column} {ddl}")
        ensure_column("applications", "status", "TEXT NOT NULL DEFAULT 'new'")
        ensure_column("applications", "admin_note", "TEXT NOT NULL DEFAULT ''")
        ensure_column("applications", "files_json", "TEXT NOT NULL DEFAULT '[]'")
        ensure_column("applications", "updated_at", "TEXT")
        conn.execute("UPDATE applications SET updated_at = COALESCE(updated_at, created_at)")
        conn.commit()

    # 3. Initialisation ORM (Nouveau système : Postgres ou SQLite ORM)
    from app.db.session import engine
    from app.db.base import Base
    from sqlalchemy import text
    import time
    
    # Wait for DB logic
    print("INFO: Waiting for database connection...")
    max_retries = 10
    for attempt in range(max_retries):
        try:
            with engine.connect() as conn:
                conn.execute(text("SELECT 1"))
            print(f"INFO: Successfully connected to database at {engine.url.host} ({engine.url.database})!")
            break
        except Exception as e:
            if attempt < max_retries - 1:
                print(f"WARNING: Database not ready, waiting 3s... (Attempt {attempt+1}/{max_retries})")
                time.sleep(3)
            else:
                print("CRITICAL: Failed to connect to database after multiple attempts.")
                raise e

    # Importer les modèles pour que Base les connaisse !
    from app.models.user import User
    from app.models.application import Application
    from app.models.contact import Contact
    from app.models.pre_registration import PreRegistration
    from app.models.club_join import ClubJoin
    
    Base.metadata.create_all(bind=engine)
    print("INFO: Database Tables (ORM) initialized successfully.")
