import cloudinary
import cloudinary.uploader
from fastapi import UploadFile, HTTPException
import io
from pathlib import Path
import secrets
import magic
from app.core.config import settings

ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "application/pdf"]
MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024  # 5 MB

def _configure_cloudinary():
    """Configure le client Cloudinary une seule fois, en échec silencieux si variables manquantes."""
    if settings.CLOUDINARY_CLOUD_NAME and settings.CLOUDINARY_API_KEY and settings.CLOUDINARY_API_SECRET:
        cloudinary.config(
            cloud_name=settings.CLOUDINARY_CLOUD_NAME,
            api_key=settings.CLOUDINARY_API_KEY,
            api_secret=settings.CLOUDINARY_API_SECRET,
            secure=True
        )
        return True
    return False

IS_CLOUD_ENABLED = _configure_cloudinary()

def _safe_filename(original_name: str) -> str:
    """Nettoie un nom de fichier pour en faire un identifiant Cloudinary valide."""
    import re
    raw = Path(original_name).stem
    cleaned = re.sub(r"[^a-zA-Z0-9._-]+", "_", raw).strip("._")
    return cleaned or "upload"

def validate_file(file_bytes: bytes, content_type: str, filename: str) -> None:
    """Valide la taille et le type MIME d'un fichier AVANT upload."""
    if len(file_bytes) > MAX_FILE_SIZE_BYTES:
        raise HTTPException(
            status_code=413,
            detail=f"Fichier '{filename}' trop volumineux ({len(file_bytes) // 1024 // 1024}Mo). Max: 5Mo."
        )
    if not file_bytes:
        raise HTTPException(status_code=400, detail=f"Le fichier '{filename}' est vide.")

    try:
        mime = magic.from_buffer(file_bytes[:2048], mime=True)
    except Exception:
        mime = content_type

    if mime not in ALLOWED_MIME_TYPES:
        raise HTTPException(
            status_code=400,
            detail=f"Type de fichier non autorisé détecté: '{mime}'. Acceptés: PDF, JPEG, PNG."
        )

def upload_file_to_cloud(file_bytes: bytes, original_filename: str, folder: str) -> str:
    """
    Envoie le fichier vers Cloudinary et retourne l'URL sécurisée (https).
    En cas de problème de configuration ou de réseau, lève une HTTPException.
    """
    if not IS_CLOUD_ENABLED:
        raise HTTPException(
            status_code=500,
            detail="Configuration Cloudinary manquante. Définissez CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET dans .env"
        )

    clean_name = _safe_filename(original_filename)
    unique_suffix = secrets.token_hex(4)
    public_id = f"{clean_name}_{unique_suffix}"

    try:
        response = cloudinary.uploader.upload(
            io.BytesIO(file_bytes),
            folder=f"taysir_uploads/{folder}",
            public_id=public_id,
            resource_type="auto",  # Gère auto PDF + images
            overwrite=False
        )
        return response["secure_url"]
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Échec de l'upload vers le Cloud: {str(e)}")

def process_uploaded_files(reference: str, files: list) -> list[dict]:
    """
    Point d'entrée du service d'upload: valide et envoie chaque fichier vers le Cloud.
    Retourne une liste de métadonnées (url, nom, type) prête à être sérialisée.
    """
    if not files:
        return []

    saved_files = []
    for file_item in files:
        data = file_item.file.read()
        
        # Validation stricte avant tout appel réseau
        validate_file(data, file_item.content_type, file_item.filename or "upload")

        # Upload Cloud
        secure_url = upload_file_to_cloud(data, file_item.filename or "upload", reference)

        saved_files.append({
            "docKey": Path(file_item.filename or "upload").stem.split(".")[0],
            "originalName": file_item.filename,
            "contentType": file_item.content_type,
            "size": len(data),
            "fileUrl": secure_url,       # Nouvelle clé : URL cloud (plus de 'relativePath' local)
        })

    return saved_files

def extract_public_id(file_url: str) -> str | None:
    """Extrait le public_id Cloudinary à partir de l'URL sécurisée."""
    if not file_url or "res.cloudinary.com" not in file_url:
        return None
    try:
        parts = file_url.split("/upload/")
        if len(parts) < 2:
            return None
        path_part = parts[1]
        import re
        path_part = re.sub(r'^v\d+/', '', path_part)
        public_id = path_part.rsplit('.', 1)[0]
        return public_id
    except Exception as e:
        print(f"Error extracting public_id: {e}")
        return None

def delete_file_from_cloud(public_id: str) -> bool:
    """Supprime un fichier de Cloudinary via son public_id."""
    if not IS_CLOUD_ENABLED or not public_id:
        return False
    try:
        # Essayer avec resource_type image (qui est le défaut et gère aussi les PDF)
        response = cloudinary.uploader.destroy(public_id, resource_type="image", invalidate=True)
        if response.get("result") != "ok":
            # Essayer avec raw si non trouvé
            response = cloudinary.uploader.destroy(public_id, resource_type="raw", invalidate=True)
        return response.get("result") == "ok"
    except Exception as e:
        print(f"Erreur delete Cloudinary pour {public_id}: {e}")
        return False
