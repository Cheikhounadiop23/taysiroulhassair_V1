import requests
import time
import sys

BASE_URL = "https://taysir-backend-5dde.onrender.com"
TEST_TIMEOUT = 10
ADMIN_EMAIL = "admin@taysir.com"
ADMIN_PASSWORD = "password123"

print(f"======================================")
print(f"Demarrage de la validation : {BASE_URL}")
print(f"======================================\n")

results = {"passed": 0, "failed": 0, "warnings": []}

def log_test(name, success, response_time=None, details=""):
    if success:
        t_str = f"({response_time:.2f}s)" if response_time else ""
        print(f"[PASS] {name} {t_str} {details}")
        results["passed"] += 1
    else:
        print(f"[FAIL] {name} - {details}")
        results["failed"] += 1

# 1. Performance / Health
try:
    start_t = time.time()
    res = requests.get(f"{BASE_URL}/api/health", timeout=TEST_TIMEOUT)
    dur = time.time() - start_t
    if res.status_code == 200:
        log_test("Health Check (Base Perf)", True, dur)
    else:
        log_test("Health Check (Base Perf)", False, details=f"HTTP {res.status_code}")
except Exception as e:
    log_test("Health Check (Base Perf)", False, details=str(e))

# 3. CORS Validation
try:
    start_t = time.time()
    headers = {"Origin": "https://random-netlify-url.netlify.app", "Access-Control-Request-Method": "POST"}
    res = requests.options(f"{BASE_URL}/api/v1/auth/login", headers=headers, timeout=TEST_TIMEOUT)
    dur = time.time() - start_t
    cors_allowed = res.headers.get("access-control-allow-origin")
    if res.status_code in [200, 204] and cors_allowed:
        log_test(f"CORS Validation (Origin: {cors_allowed})", True, dur)
    else:
        log_test("CORS Validation", False, details=f"HTTP {res.status_code}. Headers: {dict(res.headers)}")
except Exception as e:
    log_test("CORS Validation", False, details=str(e))

# 4. Robustesse (Bad Auth)
try:
    start_t = time.time()
    res = requests.post(f"{BASE_URL}/api/v1/auth/login", data={"username": "admin@taysir.com", "password": "badpassword"})
    dur = time.time() - start_t
    if res.status_code == 401:
         log_test("Robustesse (Bad Login Rejeté propement)", True, dur)
    else:
         log_test("Robustesse (Bad Login)", False, details=f"Returned {res.status_code} au lieu de 401")
except Exception as e:
    log_test("Robustesse (Bad Login)", False, details=str(e))

# 5. Auth (Good Login)
jwt_token = None
try:
    start_t = time.time()
    res = requests.post(f"{BASE_URL}/api/v1/auth/login", data={"username": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    dur = time.time() - start_t
    if res.status_code == 200:
        jwt_token = res.json().get("access_token")
        log_test("Auth JWT (Login Réussi)", True, dur)
    else:
        log_test("Auth JWT (Login)", False, details=f"HTTP {res.status_code}")
except Exception as e:
    log_test("Auth JWT (Login)", False, details=str(e))

# 6. E2E: Soumission d'une candidature avec fichiers légers (Cloudinary)
file_id = None
if jwt_token:
    try:
        # Faux contenu PDF
        fake_pdf = b"%PDF-1.4 TEST FILE CONTENT"
        files = {
            "file": ("test_cv.pdf", fake_pdf, "application/pdf")
        }
        data = {
            "parcours": "TEST_AUTO",
            "prenom": "TEST_BOT",
            "nom": "TEST_SUBMISSION",
            "email": "testbot@daarataysir.com",
            "telephone": "000000000",
            "motivation": "Ceci est un test automatisé vérifiant Cloudinary et la BDD."
        }
        start_t = time.time()
        res = requests.post(f"{BASE_URL}/api/v1/applications", data=data, files=files)
        dur = time.time() - start_t
        if res.status_code in [200, 201]:
            resp_data = res.json()
            test_reference = resp_data.get("data", {}).get("reference") or resp_data.get("reference")
            log_test("E2E Soumission Application + Cloudinary", True, dur, details=f"Ref: {test_reference}")
            file_id = test_reference
        else:
             log_test("E2E Soumission Application", False, details=f"HTTP {res.status_code}: {res.text}")
    except Exception as e:
        log_test("E2E Soumission Application", False, details=str(e))

# 7. E2E: DB Extraction (Admin)
if jwt_token and file_id:
    try:
        start_t = time.time()
        headers = {"Authorization": f"Bearer {jwt_token}"}
        res = requests.get(f"{BASE_URL}/api/v1/admin/dossiers", headers=headers)
        dur = time.time() - start_t
        if res.status_code == 200:
             dossiers = res.json().get("items", [])
             found = next((d for d in dossiers if getattr(d, 'get', lambda x: None)('reference') == file_id or (isinstance(d, dict) and d.get('reference') == file_id)), None)
             if found:
                 files_json = found.get('files_json', '[]')
                 # Check if cloudinary url exists
                 has_cloud_url = "cloudinary.com" in files_json
                 log_test("E2E Vérification Base de données (Admin)", True, dur, details=f"Dossier trouvé. Fichiers Cloud: {'OUI' if has_cloud_url else 'NON'}")
                 print(f"\n Action Manuelle Requise ============================")
                 print(f"ID/REFERENCE à DELETE : {file_id}")
                 print(f"Auteur : TEST_BOT TEST_SUBMISSION")
                 print(f"==========================================================")
             else:
                 log_test("E2E Vérification DB", False, details="Dossier introuvable via l'API Admin.")
        else:
            log_test("E2E Vérification DB", False, details=f"HTTP {res.status_code}")
    except Exception as e:
        log_test("E2E DB Retrieval", False, details=str(e))

print(f"\n Tests reussis : {results['passed']}")
print(f" Echecs       : {results['failed']}")

if results['failed'] > 0:
    sys.exit(1)
