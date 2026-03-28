from app.core.config import settings
from app.db.database import get_db as get_raw_db
from app.db.session import get_db_session

def get_db():
    if settings.USE_SQLITE:
        yield from get_raw_db()
    else:
        yield from get_db_session()
