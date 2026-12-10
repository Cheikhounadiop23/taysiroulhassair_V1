# Cree les bases de developpement (daara) et de tests (daara_test_phase6),
# les comptes MySQL daara_app et daara_test, et ecrit backend\.env.testing.
#
# Usage, depuis la racine du depot :
#   powershell -ExecutionPolicy Bypass -File scripts\windows\creer-bases.ps1
#
# Les mots de passe sont saisis en masque. Celui de daara_app n'est ecrit
# nulle part : il faudra le reporter soi-meme dans backend\.env (DB_PASSWORD).
# Celui de daara_test est ecrit dans backend\.env.testing, ignore par Git.
# Le script suppose le compte root de WAMP sans mot de passe (valeur par defaut).

$backend = Join-Path (Split-Path -Parent (Split-Path -Parent $PSScriptRoot)) 'backend'
$envTesting = Join-Path $backend '.env.testing'

if (-not (Get-Command mysql -ErrorAction SilentlyContinue)) {
    Write-Host "mysql introuvable : ajoute MySQL de WAMP au PATH puis rouvre PowerShell." -ForegroundColor Red
    exit 1
}
if (-not (Test-Path $backend)) {
    Write-Host "Dossier backend introuvable : $backend" -ForegroundColor Red
    exit 1
}

# La saisie reste masquee. La zone native temporaire est effacee apres conversion.
function Lire-MotDePasse($invite) {
    $s = Read-Host $invite -AsSecureString
    $b = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($s)
    try { [Runtime.InteropServices.Marshal]::PtrToStringBSTR($b) }
    finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($b) }
}

# Applique les contraintes du script avant d'interpoler la valeur dans les ordres SQL.
function Demander-MotDePasse($compte) {
    $a = Lire-MotDePasse "Mot de passe pour $compte"
    $b = Lire-MotDePasse "Confirme le mot de passe"
    if ($a -ne $b)            { Write-Host "Les deux saisies different." -ForegroundColor Red; exit 1 }
    if ($a.Length -lt 8)      { Write-Host "8 caracteres minimum." -ForegroundColor Red; exit 1 }
    if ($a -match "['`"\\\s]") { Write-Host "Caracteres interdits : ' `" \ et espaces" -ForegroundColor Red; exit 1 }
    return $a
}

# Envoie le lot sur l'entree standard de MySQL et s'arrete sur un echec du client.
function Executer-Sql($lignes) {
    ($lignes -join "`n") | mysql -u root
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Echec MySQL (code $LASTEXITCODE). L'icone WampServer est-elle verte ?" -ForegroundColor Red
        exit $LASTEXITCODE
    }
}

# 1. Base de developpement + compte applicatif
$app = Demander-MotDePasse 'daara_app (base de developpement, a reporter dans backend\.env)'
Executer-Sql @(
    "CREATE DATABASE IF NOT EXISTS daara CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
    "CREATE USER IF NOT EXISTS 'daara_app'@'127.0.0.1' IDENTIFIED BY '$app';"
    "ALTER USER 'daara_app'@'127.0.0.1' IDENTIFIED BY '$app';"
    "GRANT ALL PRIVILEGES ON daara.* TO 'daara_app'@'127.0.0.1';"
    "FLUSH PRIVILEGES;"
)
$app = $null
Write-Host "OK : base daara et compte daara_app." -ForegroundColor Green

# 2. Base de tests + compte dedie + backend\.env.testing
if (Test-Path $envTesting) {
    Write-Host "$envTesting existe deja : base de tests non modifiee." -ForegroundColor Yellow
} else {
    $test = Demander-MotDePasse 'daara_test (base de tests, ecrit dans backend\.env.testing)'
    Executer-Sql @(
        "CREATE DATABASE IF NOT EXISTS daara_test_phase6 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
        "CREATE USER IF NOT EXISTS 'daara_test'@'127.0.0.1' IDENTIFIED BY '$test';"
        "ALTER USER 'daara_test'@'127.0.0.1' IDENTIFIED BY '$test';"
        "GRANT ALL PRIVILEGES ON daara_test_phase6.* TO 'daara_test'@'127.0.0.1';"
        "FLUSH PRIVILEGES;"
    )
    # Guillemets simples : phpdotenv n'interpole rien.
    $content = @(
        "APP_ENV=testing"
        "DB_CONNECTION=mysql"
        "DB_HOST=127.0.0.1"
        "DB_PORT=3306"
        "DB_DATABASE=daara_test_phase6"
        "DB_USERNAME=daara_test"
        "DB_PASSWORD='$test'"
        "DB_URL="
        "DATABASE_URL="
        "DB_SOCKET="
    ) -join "`n"
    [IO.File]::WriteAllText($envTesting, $content + "`n", (New-Object Text.UTF8Encoding($false)))
    $test = $null; $content = $null
    Write-Host "OK : base daara_test_phase6, compte daara_test et backend\.env.testing." -ForegroundColor Green
}

mysql -u root -e "SELECT user, host FROM mysql.user WHERE user LIKE 'daara%'; SHOW DATABASES LIKE 'daara%';"
