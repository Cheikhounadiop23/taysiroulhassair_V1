from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.core.config import settings

if settings.USE_SQLITE:
    # Mode transitionnel : conserver SQLite avec l'ORM
    engine = create_engine(
        f"sqlite:///{settings.DB_PATH}", 
        connect_args={"check_same_thread": False}
    )
else:
    # Mode final : PostgreSQL
    engine = create_engine(settings.DATABASE_URL)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def get_db_session():
    """Dependency injection pour FastAPI avec SQLAlchemy"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
