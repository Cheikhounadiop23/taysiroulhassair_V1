from fastapi.testclient import TestClient
from app.main import app
import sys

client = TestClient(app)

def test_security():
    try:
        # 1. Accès Admin refusé sans token
        print("Test 1: GET /api/v1/admin/dossiers sans token...")
        r = client.get("/api/v1/admin/dossiers")
        assert r.status_code == 401, f"Expected 401, got {r.status_code}"
        print(" -> OK (401 Unauthorized, accès refusé attendu)")

        # 2. Login avec mauvais mdp
        print("Test 2: POST /api/v1/auth/login (Mauvais mot de passe)...")
        r = client.post("/api/v1/auth/login", data={"username": "admin@taysir.com", "password": "wrong_password"})
        assert r.status_code == 401, f"Expected 401, got {r.status_code}"
        print(" -> OK (401 Unauthorized, login rejeté)")

        # 3. Login succes
        print("Test 3: POST /api/v1/auth/login (Bonnes credentials)...")
        r = client.post("/api/v1/auth/login", data={"username": "admin@taysir.com", "password": "password123"})
        assert r.status_code == 200, f"Expected 200, got {r.status_code}"
        token = r.json()["access_token"]
        print(" -> OK (Token JWT reçu !)")

        # 4. Acces Admin avec token
        print("Test 4: GET /api/v1/admin/dossiers (Avec Token JWT)...")
        r = client.get("/api/v1/admin/dossiers", headers={"Authorization": f"Bearer {token}"})
        assert r.status_code == 200, f"Expected 200, got {r.status_code}"
        print(" -> OK (200 OK, données chiffrées/autorisées)")

        print("\n\U00002705 TOUS LES TESTS SÉCURITÉ DE LA PHASE 3 SONT VALIDÉS !")
    except Exception as e:
        print(f"ECHEC DES TESTS: {e}")
        sys.exit(1)

if __name__ == "__main__":
    test_security()
