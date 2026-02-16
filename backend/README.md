# Backend Documentation

The Karyam.ai backend is a high-performance, asynchronous REST API built with **FastAPI**.

## Directory Structure

```
backend/
├── routes/         # API Route Controllers
├── models/         # SQLModel Database Models
├── services/       # Business Logic Services
├── data/           # Static/Seed Data
├── alembic/        # Database Migrations
├── main.py         # Application Entry Point
├── config.py       # Configuration Management
└── verify_workflow.py # Testing/Verification Scripts
```

## Setup & Configuration

### Environment Variables

Create a `.env` file in the `backend/` directory:

```env
DATABASE_URL=sqlite:///./database.db
SECRET_KEY=your_secret_info_here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### Installation

```bash
# Create venv
python -m venv venv
source venv/bin/activate  # or .\venv\Scripts\activate

# Install deps
pip install -r requirements.txt
```

### Running the Server

```bash
uvicorn main:app --reload
```
Access Swagger UI at `http://localhost:8000/docs`.

## Database Management

We use **SQLModel** (combining SQLAlchemy + Pydantic).

-   **Initialize DB**: Run `python create_db_and_seed.py` to create tables and populate initial data.
-   **Migrations**: Use Alembic (configuration in `alembic.ini`).
    ```bash
    alembic revision --autogenerate -m "message"
    alembic upgrade head
    ```

## Development Guidelines

1.  **Type Hints**: All function signatures must be type-hinted.
2.  **Pydantic Models**: Use Pydantic for request/response validation.
3.  **Async/Await**: Use `async def` for route handlers handling I/O.
4.  **Error Handling**: Use `HTTPException` for API errors.

## Testing

Run tests with `pytest`:

```bash
pytest
```
