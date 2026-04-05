from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import field_validator
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent.parent

class Settings(BaseSettings):
    PROJECT_NAME: str = "Daara Taysiroul Hassir API"
    PROJECT_VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"
    
    # Environment logic
    DEBUG: bool = True
    ENVIRONMENT: str = "development"
    USE_SQLITE: bool = True  # Switch ORM temporaire
    
    # Database URL format for future Phase 2 (PostgreSQL)
    # Ex: postgresql://user:password@localhost:5432/taysir
    DATABASE_URL: str = f"sqlite:///{BASE_DIR}/data/taysir.db"
    
    @field_validator("DATABASE_URL", mode="before")
    @classmethod
    def assemble_db_connection(cls, v: str | None) -> str:
        if isinstance(v, str) and v.startswith("postgres://"):
            return v.replace("postgres://", "postgresql://", 1)
        return v or f"sqlite:///{BASE_DIR}/data/taysir.db"
    
    # SQLite local path fallback
    DB_PATH: Path = BASE_DIR / "data" / "taysir.db"
    UPLOADS_DIR: Path = BASE_DIR / "uploads" / "applications"
    
    # Security
    SECRET_KEY: str  # Forte contrainte : Pas de variable par défaut
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # Cloudinary
    CLOUDINARY_CLOUD_NAME: str | None = None
    CLOUDINARY_API_KEY: str | None = None
    CLOUDINARY_API_SECRET: str | None = None
    
    # Email / SMTP (Brevo)
    SMTP_HOST: str | None = None
    SMTP_PORT: int = 587
    SMTP_USER: str | None = None
    SMTP_PASSWORD: str | None = None
    EMAIL_FROM: str = "contact@taysiroulhassir.com"

    # Ancien système (à retirer progressivement)
    ADMIN_TOKEN: str = "taysir-admin"
    
    # CORS Security
    ALLOWED_ORIGINS: str = "http://localhost:3000,http://127.0.0.1:5500"
    
    @property
    def cors_origins(self) -> list[str]:
        return [origin.strip() for origin in self.ALLOWED_ORIGINS.split(",") if origin.strip()]
    
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )

settings = Settings()
