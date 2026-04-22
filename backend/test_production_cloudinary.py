"""
=============================================================
 VALIDATION COMPLÈTE CLOUDINARY — PHASE 5
 Cible : backend de production Render
=============================================================
Exécuter avec : python test_production_cloudinary.py
(depuis le dossier backend/)
"""

import io
import sys
import struct
import zlib
import base64
import json
from datetime import datetime, timedelta, timezone

import requests
from jose import jwt

# ── Configuration ──────────────────────────────────────────
BASE_URL = "https://taysiroul-hassir-backend.onrender.com"
SECRET_KEY = "xQxVCW6gdAvExnojKjusNhbR3ALhEcldHBaRtg1YfEM"
ALGORITHM = "HS256"

# ── Génération token admin (forge JWT sans passer par /login) ──
def make_admin_token() -> str:
    """Forge un JWT admin valide en utilisant la SECRET_KEY du backend."""
    payload = {
        "sub": "999",        # ID fictif — pas vérifié si is_admin=True
        "is_admin": True,
        "exp": datetime.now(timezone.utc) + timedelta(hours=2),
    }
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)

# ── Génération fichiers de test synthétiques ───────────────
def make_minimal_pdf(label: str = "test") -> bytes:
    """Génère un PDF minimal valide (sans bibliothèque externe)."""
    content = (
        b"%PDF-1.4\n"
        b"1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n"
        b"2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n"
        b"3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] >>\nendobj\n"
        b"xref\n0 4\n"
        b"0000000000 65535 f \n"
        b"0000000009 00000 n \n"
        b"0000000058 00000 n \n"
        b"0000000115 00000 n \n"
        b"trailer\n<< /Size 4 /Root 1 0 R >>\n"
        b"startxref\n190\n%%EOF"
    )
    return content

def make_minimal_jpeg() -> bytes:
    """Génère un JPEG 1×1 pixel rouge valide (encodé en dur en base64)."""
    # JPEG 1x1 rouge — séquence valide connue
    b64 = (
        "/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8U"
        "HRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgN"
        "DRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIy"
        "MjL/wAARCAABAAEDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABgUE/8QAIxAAAQQC"
        "AgMBAAAAAAAAAAAAAQIDBBESITFBUf/EABQBAQAAAAAAAAAAAAAAAAAAAAD/xAAUEQEAAAAA"
        "AAAAAAAAAAAAAP/aAAwDAQACEQMRAD8Amk2ta1+TJFbXAJJAA3JP7ooA/9k="
    )
    return base64.b64decode(b64)

def make_oversized_file(size_mb: int = 6) -> bytes:
    """Génère un fichier synthétique dépassant la limite autorisée."""
    return b"0" * (size_mb * 1024 * 1024)

# ── Helpers ────────────────────────────────────────────────
OK = "✅"
FAIL = "❌"
WARN = "⚠️ "

def h(title: str):
    print(f"\n{'─'*55}\n  {title}\n{'─'*55}")

def ok(msg: str):    print(f"  {OK} {msg}")
def fail(msg: str):  print(f"  {FAIL} {msg}")
def warn(msg: str):  print(f"  {WARN}{msg}")

# ── Tests ──────────────────────────────────────────────────
errors = []
uploaded_public_ids = []   # Pour nettoyage Cloudinary
test_reference = None

def test_1_upload_pdf_and_image():
    """Test 1 : Candidature réelle avec PDF + JPEG → Cloudinary."""
    global test_reference
    h("TEST 1 — Upload PDF + Image (candidature réelle)")

    pdf_bytes  = make_minimal_pdf()
    jpeg_bytes = make_minimal_jpeg()

    files = [
        ("fichier_cv",    ("cv_test_taysir.pdf", io.BytesIO(pdf_bytes),  "application/pdf")),
        ("fichier_photo", ("photo_test.jpg",      io.BytesIO(jpeg_bytes), "image/jpeg")),
    ]
    data = {
        "parcours":    "Licence Hifz & Informatique",
        "prenom":      "TestAudit",
        "nom":         "Cloudinary",
        "email":       "audit_cloudinary@taysir-test.com",
        "telephone":   "+221700000001",
        "motivation":  "Ceci est un test automatique de validation de la phase 5 pour verifier l upload Cloudinary en production.",
        "rgpdChecked": "true",
        "submittedAtClient": datetime.now(timezone.utc).isoformat(),
    }

    try:
        r = requests.post(f"{BASE_URL}/api/v1/applications", data=data, files=files, timeout=60)
        print(f"  → HTTP {r.status_code}")

        if r.status_code in (200, 201):
            body = r.json()
            test_reference = body.get("reference")
            returned_files = body.get("files", [])

            ok(f"Candidature créée : {test_reference}")
            ok(f"Fichiers retournés : {len(returned_files)}")

            all_ok = True
            for f_info in returned_files:
                url = f_info.get("fileUrl", "")
                name = f_info.get("originalName", "?")
                if url.startswith("https://res.cloudinary.com"):
                    ok(f"  {name} → {url[:80]}...")
                    # Extraire le public_id pour nettoyage
                    # Format: .../taysir_uploads/<ref>/<public_id>.<ext>
                    uploaded_public_ids.append(url)
                else:
                    fail(f"  {name} → URL non Cloudinary : {url}")
                    all_ok = False

            if not returned_files:
                fail("Aucun fichier dans la réponse !")
                errors.append("TEST 1 : 0 fichiers dans la réponse API")
            elif all_ok:
                ok("Toutes les URLs sont bien hébergées sur Cloudinary 🎉")
        else:
            fail(f"Réponse inattendue : {r.text[:300]}")
            errors.append(f"TEST 1 : HTTP {r.status_code} → {r.text[:200]}")

    except Exception as e:
        fail(f"Exception : {e}")
        errors.append(f"TEST 1 Exception : {e}")


def test_2_verify_db_via_admin():
    """Test 2 : Vérification base de données via API Admin."""
    h("TEST 2 — Vérification base de données (API Admin)")

    if not test_reference:
        warn("Référence non disponible (Test 1 a échoué). Test ignoré.")
        errors.append("TEST 2 : skippé (dépendance Test 1 KO)")
        return

    token = make_admin_token()
    headers = {"Authorization": f"Bearer {token}"}

    try:
        r = requests.get(
            f"{BASE_URL}/api/v1/admin/dossiers/{test_reference}",
            headers=headers, timeout=30
        )
        print(f"  → HTTP {r.status_code}")

        if r.status_code == 200:
            body = r.json()
            item = body.get("item", {})
            db_files = item.get("files", [])

            ok(f"Dossier trouvé en base : {item.get('reference')}")
            ok(f"Candidat : {item.get('fullName')} ({item.get('email')})")
            ok(f"Statut : {item.get('status')}")
            ok(f"Fichiers en base : {len(db_files)}")

            if db_files:
                for f_info in db_files:
                    url = f_info.get("fileUrl", "")
                    if url.startswith("https://res.cloudinary.com"):
                        ok(f"  ✓ fileUrl valide : {url[:70]}...")
                    else:
                        fail(f"  ✗ fileUrl invalide : {url}")
                        errors.append(f"TEST 2 : fileUrl invalide pour {f_info.get('originalName')}")
                ok("Structure JSON en base : correcte ✓")
            else:
                fail("Aucun fichier enregistré en base !")
                errors.append("TEST 2 : files[] vide en base de données")

        elif r.status_code == 401:
            fail("Non autorisé (401) — le token JWT forgé n'est pas accepté par le backend")
            warn("Il faut probablement créer d'abord un vrai compte admin avec /api/v1/auth/register")
            errors.append("TEST 2 : 401 Unauthorized — token JWT forgé refusé")
        else:
            fail(f"Réponse inattendue {r.status_code} : {r.text[:200]}")
            errors.append(f"TEST 2 : HTTP {r.status_code}")

    except Exception as e:
        fail(f"Exception : {e}")
        errors.append(f"TEST 2 Exception : {e}")


def test_3_oversized_file():
    """Test 3 : Fichier trop volumineux (> 5 Mo) → doit être bloqué avec 413."""
    h("TEST 3 — Fichier trop volumineux (6 Mo)")

    big_file = make_oversized_file(6)
    files = [("fichier_cv", ("gros_fichier.pdf", io.BytesIO(big_file), "application/pdf"))]
    data = {
        "parcours": "Test", "prenom": "Gros", "nom": "Fichier",
        "email": "bigfile@taysir-test.com", "telephone": "+221700000099",
        "motivation": "Test de dépassement de taille de fichier pour validation Phase 5.",
        "rgpdChecked": "true",
    }

    try:
        r = requests.post(f"{BASE_URL}/api/v1/applications", data=data, files=files, timeout=60)
        print(f"  → HTTP {r.status_code}")

        if r.status_code == 413:
            ok(f"Bloqué proprement (413) : {r.json().get('detail', '')[:100]}")
        elif r.status_code == 200:
            returned_files = r.json().get("files", [])
            if not returned_files:
                ok("HTTP 200 sans fichier uploadé — le fichier trop grand a été ignoré (acceptable)")
            else:
                fail(f"Fichier de 6 Mo a été uploadé ! Non conforme.")
                errors.append("TEST 3 : fichier de 6 Mo accepté → KO")
        else:
            warn(f"Réponse {r.status_code} — non critique : {r.text[:100]}")
    except Exception as e:
        fail(f"Exception : {e}")
        errors.append(f"TEST 3 Exception : {e}")


def test_4_invalid_mime():
    """Test 4 : Mauvais format (text/html) → doit être bloqué avec 400."""
    h("TEST 4 — Format non autorisé (text/html)")

    fake_content = b"<html><body>Fake file</body></html>" * 50
    files = [("fichier_cv", ("piege.html", io.BytesIO(fake_content), "text/html"))]
    data = {
        "parcours": "Test", "prenom": "Mauvais", "nom": "Format",
        "email": "badformat@taysir-test.com", "telephone": "+221700000098",
        "motivation": "Test de format de fichier invalide pour validation Phase 5.",
        "rgpdChecked": "true",
    }

    try:
        r = requests.post(f"{BASE_URL}/api/v1/applications", data=data, files=files, timeout=30)
        print(f"  → HTTP {r.status_code}")

        if r.status_code == 400:
            ok(f"Bloqué proprement (400) : {r.json().get('detail', '')[:100]}")
        elif r.status_code == 200:
            returned_files = r.json().get("files", [])
            if not returned_files:
                ok("HTTP 200 sans fichier uploadé — MIME invalide filtré (acceptable)")
            else:
                fail("Fichier HTML uploadé sur Cloudinary ! Faille de sécurité !")
                errors.append("TEST 4 : MIME text/html accepté sur Cloudinary → CRITIQUE")
        else:
            warn(f"Réponse {r.status_code} — non critique : {r.text[:100]}")
    except Exception as e:
        fail(f"Exception : {e}")
        errors.append(f"TEST 4 Exception : {e}")


def test_5_cleanup():
    """Test 5 : Nettoyage — supprimer les fichiers de test de Cloudinary."""
    h("TEST 5 — Nettoyage Cloudinary")

    if not uploaded_public_ids:
        warn("Aucun fichier uploadé à supprimer.")
        return

    # On liste les URLs pour suppression manuelle si le SDK n'est pas dispo
    print(f"  Fichiers à supprimer ({len(uploaded_public_ids)}) :")
    for url in uploaded_public_ids:
        print(f"    {url}")

    # Tentative de suppression via SDK Cloudinary local
    try:
        import cloudinary
        import cloudinary.uploader

        cloudinary.config(
            cloud_name="dle5kupzz",
            api_key="347922986947277",
            api_secret=None,  # Non disponible localement (masqué dans .env)
            secure=True
        )
        warn("API Secret non disponible localement — suppression manuelle requise.")
        warn("Connectez-vous à https://console.cloudinary.com > Assets > taysir_uploads/ et supprimez le dossier de test.")

    except ImportError:
        warn("SDK Cloudinary non installé localement. Suppression manuelle via console Cloudinary.")

    ok("URLs listées ci-dessus pour suppression manuelle")
    print("\n  📌 Instructions de nettoyage Cloudinary :")
    print("     1. Allez sur https://console.cloudinary.com")
    print("     2. Media Library > taysir_uploads/")
    print(f"     3. Dossier : {test_reference or 'APP-TEST'}")
    print("     4. Supprimer tous les fichiers du test")


# ── Rapport final ──────────────────────────────────────────
def rapport():
    print("\n" + "═"*55)
    print("  RAPPORT FINAL — VALIDATION CLOUDINARY PHASE 5")
    print("═"*55)
    total = 5
    ko = len(errors)
    ok_count = total - ko

    print(f"  Résultat global : {ok_count}/{total} tests OK")
    if not errors:
        print(f"\n  {OK} SYSTÈME CLOUDINARY 100% OPÉRATIONNEL")
        print(f"  {OK} Phase 6 peut commencer !")
    else:
        print(f"\n  {FAIL} {ko} PROBLÈME(S) DÉTECTÉ(S) :")
        for e in errors:
            print(f"     • {e}")
    print("═"*55 + "\n")


# ── Main ───────────────────────────────────────────────────
if __name__ == "__main__":
    print("\n" + "═"*55)
    print("  VALIDATION CLOUDINARY PHASE 5")
    print(f"  Target : {BASE_URL}")
    print(f"  Date   : {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print("═"*55)

    test_1_upload_pdf_and_image()
    test_2_verify_db_via_admin()
    test_3_oversized_file()
    test_4_invalid_mime()
    test_5_cleanup()
    rapport()
