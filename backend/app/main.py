from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.routes import contacts, pre_registrations, club_joins, applications, admin
from app.db.database import init_db
from app.core.errors import setup_exception_handlers
from app.api.middlewares import LoggingMiddleware

# Init de la base de données retiré lors de l'import

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.PROJECT_VERSION,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    docs_url=f"{settings.API_V1_STR}/docs",
    redoc_url=f"{settings.API_V1_STR}/redoc"
)

@app.on_event("startup")
def startup_event():
    # Initialisation de la DB
    try:
        init_db()
    except Exception as e:
        print(f"Database init error: {e}")
        
    from app.db.session import SessionLocal
    from app.models.user import User
    from app.core.security import hash_password
    import datetime
    db = SessionLocal()
    try:
        if not db.query(User).filter(User.email == "admin@taysir.com").first():
            now = datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0).isoformat()
            new_admin = User(
                username="admin", 
                email="admin@taysir.com", 
                hashed_password=hash_password("password123"), 
                is_active=True, 
                is_admin=True,
                created_at=now
            )
            db.add(new_admin)
            db.commit()
            print("ADMIN CREATED ON STARTUP")
    except Exception as e:
        print(f"Admin creation error: {e}")
    finally:
        db.close()

# Configuration custom des exceptions
setup_exception_handlers(app)

# Middlewares
app.add_middleware(LoggingMiddleware)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["*"],
)

# Montage du routeur v1
from fastapi import APIRouter
from app.api.routes import auth

api_v1_router = APIRouter()

api_v1_router.include_router(auth.router, prefix="/auth", tags=["Authentication"])
api_v1_router.include_router(contacts.router, prefix="/contacts", tags=["Contacts"])
api_v1_router.include_router(pre_registrations.router, prefix="/pre-registrations", tags=["Pre-Registrations"])
api_v1_router.include_router(club_joins.router, prefix="/club-joins", tags=["Club Joins"])
api_v1_router.include_router(applications.router, prefix="/applications", tags=["Applications"])
api_v1_router.include_router(admin.router, prefix="/admin", tags=["Admin"])

# On inclut v1 à /api/v1
app.include_router(api_v1_router, prefix=settings.API_V1_STR)

# Et pour la rétrocompatibilité (sans casser le front !), 
# on inclut exactement le même routeur sur /api directement.
app.include_router(api_v1_router, prefix="/api", include_in_schema=False)

@app.get("/api/health")
@app.get(f"{settings.API_V1_STR}/health")
def health_check():
    return {"status": "ok"}

from fastapi.responses import RedirectResponse

@app.get("/", include_in_schema=False)
def root():
    # Rassurer l'utilisateur s'il visite le lien de l'API directement
    return {"message": "Bienvenue sur l'API de Daara Taysiroul Hassir. Le backend est actif et fonctionnel.", "docs": f"{settings.API_V1_STR}/docs"}
