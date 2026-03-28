import os
import sqlite3
from pathlib import Path
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

# App imports
from app.db.base import Base
from app.models.contact import Contact
from app.models.application import Application
from app.models.pre_registration import PreRegistration
from app.models.club_join import ClubJoin
from app.models.user import User
from app.core.config import settings

# Paramètres de migration
SOURCE_SQLITE = settings.DB_PATH
TARGET_POSTGRES = settings.DATABASE_URL

if not TARGET_POSTGRES or "postgresql" not in TARGET_POSTGRES:
    print("Erreur : La variable d'environnement DATABASE_URL doit pointer vers une URL PostgreSQL.")
    print("Exemple de '.env' : DATABASE_URL=postgresql://user:password@localhost:5432/taysir")
    exit(1)

def migrate_contacts(sqlite_conn, pg_session):
    print("[1/4] Migration des Contacts...")
    rows = sqlite_conn.execute("SELECT * FROM contacts").fetchall()
    count = 0
    for row in rows:
        if pg_session.query(Contact).filter(Contact.reference == row["reference"]).first():
            continue
        c = Contact(
            reference=row["reference"], prenom=row["prenom"], nom=row["nom"],
            email=row["email"], telephone=row["telephone"], objet=row["objet"],
            message=row["message"], consent=bool(row["consent"]),
            payload_json=row["payload_json"], created_at=row["created_at"]
        )
        pg_session.add(c)
        count += 1
    pg_session.commit()
    print(f" -> {count} contacts migrés.")

def migrate_pre_registrations(sqlite_conn, pg_session):
    print("[2/4] Migration des Pré-inscriptions...")
    rows = sqlite_conn.execute("SELECT * FROM pre_registrations").fetchall()
    count = 0
    for row in rows:
        if pg_session.query(PreRegistration).filter(PreRegistration.reference == row["reference"]).first():
            continue
        c = PreRegistration(
            reference=row["reference"], source_page=row["source_page"], full_name=row["full_name"],
            prenom=row["prenom"], nom=row["nom"], email=row["email"], telephone=row["telephone"],
            programme=row["programme"], campus=row["campus"], internat=row["internat"],
            niveau_etudes=row["niveau_etudes"], payload_json=row["payload_json"], created_at=row["created_at"]
        )
        pg_session.add(c)
        count += 1
    pg_session.commit()
    print(f" -> {count} pré-inscriptions migrées.")

def migrate_club_joins(sqlite_conn, pg_session):
    print("[3/4] Migration des Adhésions Clubs...")
    rows = sqlite_conn.execute("SELECT * FROM club_joins").fetchall()
    count = 0
    for row in rows:
        if pg_session.query(ClubJoin).filter(ClubJoin.reference == row["reference"]).first():
            continue
        c = ClubJoin(
            reference=row["reference"], club=row["club"], prenom=row["prenom"], nom=row["nom"],
            email=row["email"], whatsapp=row["whatsapp"], annee_etudes=row["annee_etudes"],
            campus=row["campus"], motivations_json=row["motivations_json"], competences=row["competences"],
            payload_json=row["payload_json"], created_at=row["created_at"]
        )
        pg_session.add(c)
        count += 1
    pg_session.commit()
    print(f" -> {count} adhésions club migrées.")

def migrate_applications(sqlite_conn, pg_session):
    print("[4/4] Migration des Candidatures...")
    rows = sqlite_conn.execute("SELECT * FROM applications").fetchall()
    count = 0
    for row in rows:
        if pg_session.query(Application).filter(Application.reference == row["reference"]).first():
            continue
        c = Application(
            reference=row["reference"], parcours=row["parcours"], prenom=row["prenom"], nom=row["nom"],
            email=row["email"], telephone=row["telephone"], rgpd_checked=bool(row["rgpd_checked"]),
            status=row["status"], admin_note=row["admin_note"], files_json=row["files_json"],
            payload_json=row["payload_json"], created_at=row["created_at"], updated_at=row["updated_at"]
        )
        pg_session.add(c)
        count += 1
    pg_session.commit()
    print(f" -> {count} candidatures migrées.")

def migrate():
    print(f"Ouverture de SQLite: {SOURCE_SQLITE}...")
    if not SOURCE_SQLITE.exists():
        print("Bdd SQLite introuvable. Rien à migrer.")
        return
        
    sqlite_conn = sqlite3.connect(SOURCE_SQLITE)
    sqlite_conn.row_factory = sqlite3.Row

    print("Connexion à PostgreSQL et génération des tables...")
    engine = create_engine(TARGET_POSTGRES)
    Base.metadata.create_all(bind=engine)
    Session = sessionmaker(bind=engine)
    pg_session = Session()

    try:
        migrate_contacts(sqlite_conn, pg_session)
        migrate_pre_registrations(sqlite_conn, pg_session)
        migrate_club_joins(sqlite_conn, pg_session)
        migrate_applications(sqlite_conn, pg_session)
        print("Migration reussie avec succes !")
    except Exception as e:
        pg_session.rollback()
        print(f"Erreur fatale lors de la migration : {e}")
    finally:
        pg_session.close()
        sqlite_conn.close()

if __name__ == "__main__":
    migrate()
