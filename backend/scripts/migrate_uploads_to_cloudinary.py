import os
import sys
import json
import logging
from pathlib import Path

# Ajouter le dossier parent (backend/) au PYTHONPATH pour pouvoir importer `app`
current_dir = Path(__file__).resolve().parent
backend_dir = current_dir.parent
sys.path.append(str(backend_dir))
print("Imports starting...")
from app.db.session import SessionLocal
print("SessionLocal imported.")
from app.models.application import Application
print("Application imported.")
from app.services.upload_service import upload_file_to_cloud
print("upload_service imported.")
from app.core.config import settings
print("settings imported.")

# Configuration du logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
    handlers=[logging.StreamHandler(sys.stdout)]
)
logger = logging.getLogger(__name__)

def get_real_local_path(relative_path: str) -> Path | None:
    """Tente de résoudre le chemin local réel d'un fichier à partir de son relativePath."""
    # Le chemin relatif stocké dans l'ancien système pouvait être: "applications/filename.pdf" ou juste "filename.pdf"
    
    # 1. Tester avec le dossier uploads complet
    p1 = settings.BASE_DIR / "uploads" / relative_path
    if p1.exists() and p1.is_file():
        return p1
        
    # 2. Tester avec settings.UPLOADS_DIR + filename (si relativePath contient un dossier)
    filename = Path(relative_path).name
    p2 = settings.UPLOADS_DIR / filename
    if p2.exists() and p2.is_file():
        return p2
        
    # 3. Tester dans UPLOADS_DIR direct
    p3 = settings.BASE_DIR / "uploads" / filename
    if p3.exists() and p3.is_file():
        return p3

    return None

def migrate_files():
    logger.info("=" * 60)
    logger.info("DÉMARRAGE DE LA MIGRATION DES FICHIERS LOCAUX VERS CLOUDINARY")
    logger.info("=" * 60)

    db = SessionLocal()
    
    stats = {
        "applications_scanned": 0,
        "files_found": 0,
        "files_migrated": 0,
        "files_not_found_locally": 0,
        "upload_errors": 0,
        "applications_updated": 0
    }

    try:
        # Récupérer tous les dossiers
        applications = db.query(Application).all()
        stats["applications_scanned"] = len(applications)
        logger.info(f"{len(applications)} dossiers (Application) trouvés dans la base de données.")

        for app_record in applications:
            try:
                files_data = json.loads(app_record.files_json)
            except json.JSONDecodeError:
                logger.warning(f"  [!] JSON invalide pour la candidature {app_record.reference}. Ignoré.")
                continue

            if not isinstance(files_data, list):
                continue
            
            modified = False
            
            for file_item in files_data:
                # Identifier les fichiers locaux (ceux qui ont un relativePath et PAS de fileUrl)
                if "relativePath" in file_item and "fileUrl" not in file_item:
                    stats["files_found"] += 1
                    rel_path = file_item["relativePath"]
                    orig_name = file_item.get("originalName", Path(rel_path).name)
                    logger.info(f"  -> Traitement du fichier local: {rel_path} (Ref: {app_record.reference})")

                    # Résoudre le chemin local
                    local_path = get_real_local_path(rel_path)
                    
                    if not local_path:
                        logger.error(f"     [X] Fichier introuvable localement: {rel_path}")
                        stats["files_not_found_locally"] += 1
                        continue
                    
                    # Upload
                    try:
                        with open(local_path, "rb") as f:
                            file_bytes = f.read()
                        
                        logger.info(f"     [~] Upload vers Cloudinary ({len(file_bytes)} octets)...")
                        secure_url = upload_file_to_cloud(
                            file_bytes=file_bytes,
                            original_filename=orig_name,
                            folder=app_record.reference
                        )
                        
                        # Mise à jour de l'objet JSON
                        file_item["fileUrl"] = secure_url
                        del file_item["relativePath"]
                        modified = True
                        
                        logger.info(f"     [V] Succès ! URL Cloud: {secure_url}")
                        stats["files_migrated"] += 1
                        
                    except Exception as e:
                        logger.error(f"     [X] Erreur d'upload pour {rel_path}: {str(e)}")
                        stats["upload_errors"] += 1

                # Cas où un relP existe EN PLUS de fileUrl (nettoyage si déjà cloud)
                elif "relativePath" in file_item and "fileUrl" in file_item:
                    del file_item["relativePath"]
                    modified = True

            if modified:
                try:
                    # Enregistrer les modifs en DB
                    app_record.files_json = json.dumps(files_data, ensure_ascii=False)
                    db.commit()
                    stats["applications_updated"] += 1
                    logger.info(f"  [!] Candidature {app_record.reference} mise à jour en base.")
                except Exception as e:
                    db.rollback()
                    logger.error(f"  [X] Erreur lors de l'update BDD pour {app_record.reference}: {str(e)}")

    except Exception as e:
        logger.critical(f"ERREUR FATALE LORS DE LA MIGRATION: {str(e)}")
    finally:
        db.close()

    logger.info("\n" + "=" * 60)
    logger.info("BILAN DE LA MIGRATION")
    logger.info("=" * 60)
    logger.info(f"Candidatures scannées       : {stats['applications_scanned']}")
    logger.info(f"Fichiers locaux détectés    : {stats['files_found']}")
    logger.info(f"Fichiers migrés avec succès : {stats['files_migrated']}")
    logger.info(f"Mises à jour base de données: {stats['applications_updated']}")
    if stats['files_not_found_locally'] > 0:
        logger.warning(f"Fichiers introuvables local : {stats['files_not_found_locally']}")
    if stats['upload_errors'] > 0:
        logger.error(f"Erreurs d'upload Cloudinary : {stats['upload_errors']}")
    logger.info("=" * 60)

if __name__ == "__main__":
    migrate_files()
