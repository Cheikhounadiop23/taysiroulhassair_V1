import os
import sys
import secrets
import string
import argparse
from datetime import datetime, timezone
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from app.db.session import SessionLocal
from app.models.user import User
from app.core.security import hash_password

def generate_password(length=14):
    alphabet = string.ascii_letters + string.digits + "!@#$%^&*"
    return ''.join(secrets.choice(alphabet) for i in range(length))

def init_admin():
    parser = argparse.ArgumentParser(description="Générer un administrateur")
    parser.add_argument("--email", default="admin@taysir.com", help="Email admin")
    parser.add_argument("--password", help="Password admin", default=None)
    parser.add_argument("--reset", action="store_true", help="Forcer la réinitialisation du mot de passe")
    args = parser.parse_args()

    db = SessionLocal()
    email = args.email
    password = args.password or generate_password()
    
    try:
        user = db.query(User).filter(User.email == email).first()
        if not user:
            print("\n" + "="*50)
            print("CREATION DE L'ADMINISTRATEUR SECURISE")
            print("="*50)
            
            now = datetime.now(timezone.utc).replace(microsecond=0).isoformat()
            new_admin = User(
                username=email.split("@")[0],
                email=email,
                hashed_password=hash_password(password),
                is_active=True,
                is_admin=True,
                created_at=now
            )
            db.add(new_admin)
            db.commit()
            print(f"Administrateur genere avec succes !")
            print(f"Email    : {email}")
            print(f"Password : {password}")
            print(f"ATTENTION: A CONSERVER PRECIEUSEMENT - AUCUN RETRAIT POSSIBLE EN CLAIR !")
            print("="*50 + "\n")
        else:
            if args.reset:
                user.hashed_password = hash_password(password)
                db.commit()
                print("\n" + "="*50)
                print(f"Mot de passe reinitialise pour l'admin existant : {email}.")
                print(f"Nouveau Password : {password}")
                print("="*50 + "\n")
            else:
                print(f"L'administrateur existe déjà ({email}). Utilisez --reset pour changer son mot de passe.")
    except Exception as e:
        print(f"Erreur lors de la création : {e}")
    finally:
        db.close()

if __name__ == "__main__":
    init_admin()
