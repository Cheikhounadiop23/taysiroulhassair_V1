import os
os.environ["USE_SQLITE"] = "false" # Forcer l'utilisation de l'ORM via Pydantic

from app.db.session import SessionLocal
from app.schemas.contact import ContactCreate
from app.services.contacts_service import create_contact

def test():
    db = SessionLocal()
    try:
        contact = ContactCreate(
            prenom="Test", 
            nom="ORM", 
            email="orm@test.com", 
            telephone="0123456789",
            objet="Test ORM Cohabitation", 
            message="Hello from ORM ! C'est un test de la phase 2.", 
            consent=True
        )
        res = create_contact(db, contact)
        print("ORM Contact Test Success:", res)
    except Exception as e:
        print("ORM Contact Test Failed:", e)
    finally:
        db.close()

if __name__ == "__main__":
    test()
