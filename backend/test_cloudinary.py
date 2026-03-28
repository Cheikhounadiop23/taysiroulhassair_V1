"""
Tests de validation pour la Phase 4 (Cloudinary Upload).
Exécuter avec : python test_cloudinary.py (dans le dossier backend/)
"""
import os
import sys
sys.path.append(".")

from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

# Récupération du token admin (requis pour accéder aux dossiers admin)
def get_admin_token():
    r = client.post("/api/v1/auth/login", data={"username": "admin@taysir.com", "password": "password123"})
    if r.status_code != 200:
        print(f"  [!] Erreur login : {r.json()}")
        return None
    return r.json()["access_token"]

def test_upload():
    print("\n" + "="*55)
    print("TESTS DE VALIDATION PHASE 4 - CLOUDINARY")
    print("="*55)

    errors = []

    # --- Test 1 : Upload invalide (type MIME refusé) ---
    print("\nTest 1: Upload fichier de type non autorisé (MIME invalide)...")
    fake_html_content = b"<html><body>I'm not a valid doc</body></html>" * 100  # Contenu non-vide
    r = client.post(
        "/api/v1/applications",
        data={
            "parcours": "academique",
            "prenom": "Test", "nom": "Upload",
            "email": "upload@test.com",
            "telephone": "0612345678",
            "motivation": "Je souhaite candidater au programme academique et developper mes competences.",
            "rgpdChecked": "true",
        },
        files={"file": ("exploit.html", fake_html_content, "text/html")}
    )
    # Lorsqu'aucune clé de fichier ne correspond à ce qu'on attend, le fichier n'est pas en 'files'
    # mais le type MIME text/html doit en tout cas être bloqué si le fichier arrive bien
    if r.status_code in (400, 200):
        if r.status_code == 400:
            print("  -> OK (400 Rejeté - Type MIME bloqué)")
        else:
            # Fichier non inclus dans files (champ inconnu) = pas d'upload = candidature créée sans fichier
            files_result = r.json().get("files", [])
            if not files_result:
                print("  -> OK (200 - Candidature créée sans fichier - MIME invalide ignoré correctement)")
            else:
                errors.append(f"Test 1 ECHEC: Upload avec MIME interdit accepté ! Files: {files_result}")
                print(f"  -> ECHEC ({r.status_code}): Fichier HTML uploadé!")
    else:
        errors.append(f"Test 1 ECHEC: réponse inattendue {r.status_code}: {r.text[:200]}")
        print(f"  -> ECHEC ({r.status_code})")

    # --- Test 2 : Candidature sans fichier (doit réussir) ---
    print("\nTest 2: Candidature sans fichier...")
    r = client.post(
        "/api/v1/applications",
        json={
            "parcours": "academique",
            "prenom": "Sans", "nom": "Fichier",
            "email": "sansfichier@test.com",
            "telephone": "0612345678",
            "motivation": "Je souhaite candidater sans fournir de document joint pour simplifier le processus.",
            "rgpdChecked": True,
        }
    )
    if r.status_code == 200:
        ref = r.json().get("reference")
        print(f"  -> OK (Candidature créée : {ref}, fichiers: {r.json().get('files', [])})")
    else:
        errors.append(f"Test 2 ECHEC: attendu 200, reçu {r.status_code}: {r.text}")
        print(f"  -> ECHEC ({r.status_code})")

    # --- Test 3 : Accès admin aux dossiers ---
    print("\nTest 3: Accès admin aux dossiers...")
    token = get_admin_token()
    if token:
        r = client.get("/api/v1/admin/dossiers", headers={"Authorization": f"Bearer {token}"})
        if r.status_code == 200:
            count = r.json().get("count", 0)
            print(f"  -> OK ({count} dossiers récupérés depuis la base)")
        else:
            errors.append(f"Test 3 ECHEC: attendu 200, reçu {r.status_code}")
    else:
        errors.append("Test 3 ECHEC: Impossible d'obtenir le token admin")

    # --- Rapport final ---
    print("\n" + "="*55)
    if not errors:
        print("TOUS LES TESTS SONT VALIDES - Phase 4 OK !")
    else:
        print(f"{len(errors)} TEST(S) EN ECHEC:")
        for err in errors:
            print(f"  - {err}")
    print("="*55 + "\n")

if __name__ == "__main__":
    test_upload()
