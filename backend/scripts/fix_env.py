import secrets
import os
from pathlib import Path

def fix_env():
    env_path = Path(__file__).resolve().parent.parent / ".env"
    
    if not env_path.exists():
        print("Fichier .env introuvable.")
        return
        
    content = env_path.read_text(encoding="utf-8")
    if "SECRET_KEY" in content:
        print("SECRET_KEY existe déjà dans .env")
        return
        
    key = secrets.token_urlsafe(32)
    with env_path.open("a", encoding="utf-8") as f:
        f.write(f"\n# JWT Security\n")
        f.write(f"SECRET_KEY={key}\n")
    print(f"SECRET_KEY (longueur cryptographique) générée et ajoutée dans .env")

if __name__ == "__main__":
    fix_env()
