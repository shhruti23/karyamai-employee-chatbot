# Karyam.ai Architecture

This document describes the high-level architecture of the Karyam.ai platform.

## System Overview

Karyam.ai is built as a modular application with a strict separation between the frontend client and the backend API.

```mermaid
graph TD
    User[Web Client] -->|HTTPS/JSON| NextJS[Next.js Frontend]
    NextJS -->|API Calls| FastAPI[FastAPI Backend]
    FastAPI -->|ORM| DB[(PostgreSQL/SQLite)]
    FastAPI -->|Auth| JWT[JWT Auth Service]
    FastAPI -->|Queue| Celery[Task Queue]
    Celery -->|Email| SMTP[Email Service]
```

## Core Components

### 1. Frontend (Client)
-   **Framework**: Next.js 14 (App Router)
-   **Language**: TypeScript
-   **Styling**: Tailwind CSS
-   **State Management**: React Context + SWR/React Query (implied)
-   **Components**: 
    -   `components/ui`: Reusable atomic components (Buttons, Inputs).
    -   `components/layout`: Sidebar, Header, MainLayout.
    -   `features/*`: Domain-specific components (e.g., `features/attendance`).

### 2. Backend (Server)
-   **Framework**: FastAPI
-   **Language**: Python 3.10+
-   **Data Validation**: Pydantic v2
-   **Database ORM**: SQLModel (SQLAlchemy wrapper)
-   **Authentication**: OAuth2 with Password Flow + JWT Tokens.
-   **Modules**:
    -   `routes/`: API endpoints grouped by domain (auth, users, employees, finance).
    -   `services/`: Business logic layer (e.g., `email_service.py`, `tax_calculator.py`).
    -   `models/`: Database schemas.

### 3. Database
-   **Development**: SQLite (`database.db`) for ease of setup.
-   **Production**: PostgreSQL (Google Cloud SQL).
-   **Schema Management**: Alembic for migrations.

## Integration Strategy ("Plug & Play")

Karyam.ai supports a hybrid model where modules can be native or integrated from external tools.

### Data Normalization
External data (e.g., Jira tickets) is normalized into internal models (`UnifiedTask`) to allow the frontend to display data agnostically.

-   **Native Mode**: Data is read directly from Karyam tables.
-   **Integration Mode**: Adapter pattern fetches data from external APIs (Jira, Slack) and maps it to Karyam schemas.

## Security

-   **Authentication**: JWT (JSON Web Tokens) with expiration.
-   **Authorization**: Role-Based Access Control (RBAC) - `admin`, `manager`, `employee`.
-   **Data Protection**: Environment variables for secrets; PII handling compliance.

## Deployment

-   **Containerization**: Dockerfiles for both frontend and backend.
-   **CI/CD**: Cloud Build (GCP) triggers on push to `main`.
-   **Orchestration**: Cloud Run (Serverless containers).
