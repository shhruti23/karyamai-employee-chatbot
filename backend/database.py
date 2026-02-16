from sqlmodel import SQLModel, create_engine, Session

from dotenv import load_dotenv
import os

load_dotenv()
DATABASE_URL = os.getenv("DATABASE_URL")

if DATABASE_URL:
    engine = create_engine(DATABASE_URL, echo=False)
else:
    sqlite_file_name = "database.db"
    sqlite_url = f"sqlite:///{sqlite_file_name}"
    connect_args = {"check_same_thread": False}
    engine = create_engine(sqlite_url, echo=False, connect_args=connect_args)
    print(f"Database: SQLite ({sqlite_file_name})", flush=True)

if DATABASE_URL:
    # Mask password for logging
    safe_url = DATABASE_URL
    if ":" in safe_url and "@" in safe_url:
        try:
            prefix, rest = safe_url.split("://", 1)
            creds, address = rest.split("@", 1)
            user = creds.split(":")[0]
            safe_url = f"{prefix}://{user}:***@{address}"
        except:
            pass
    print(f"Database: PostgreSQL (URL: {safe_url})", flush=True)

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

def get_session():
    with Session(engine) as session:
        yield session
