# Karyam.ai - Corporate OS

Karyam.ai is a comprehensive corporate dashboard and operating system designed to unify HR, Finance, and Workstream management into a single, cohesive platform. It aims to replace fragmented toolchains (Jira, Slack, HRIS) with an integrated, AI-first solution.

## Project Structure

The repository is organized as a monorepo containing:

-   `backend/`: FastAPI application handling API requests, authentication, and database interactions.
-   `frontend/`: Next.js 14 application providing the user interface.
-   `landing/`: Marketing landing page (React/Vite).
-   `docs/`: Detailed documentation and architectural guides.
-   `implementation_plans/`: Specific feature implementation specs.

## Architecture

Karyam.ai follows a modern, decoupled architecture:

-   **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion.
-   **Backend**: FastAPI (Python 3.10+), Pydantic, SQLAlchemy/SQLModel.
-   **Database**: PostgreSQL (Production) / SQLite (Local/Dev).
-   **Infrastructure**: Docker, Google Cloud Run.

For a deep dive into the system design, see [ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Features

### HR Management
-   **Employee Directory**: Centralized profile management.
-   **Recruitment**: Applicant tracking and interview scheduling.
-   **Attendance**: Leave management and regularization workflow.
-   **Performance**: Reviews and goal tracking.

### Finance
-   **Payroll**: Automated payroll processing and tax calculation.
-   **Expenses**: Claim submission and approval workflows.
-   **General Ledger**: Chart of accounts and financial reporting.

### Workstream
-   **Project Management**: Kanban boards, sprints, and task tracking (Jira-style).
-   **Time Tracking**: Integrated with tasks and attendance.

### Corporate
-   **Team Directory**: Visual organizational chart.
-   **Calendar**: Unified team events and holidays.

## Getting Started

### Prerequisites

-   **Node.js**: v18+
-   **Python**: v3.10+
-   **Docker**: Optional (recommended for database).

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/DeepsoftAI-Tech/karyamai.git
    cd karyamai
    ```

2.  **Backend Setup:**
    ```bash
    cd backend
    python -m venv venv
    # Windows
    .\venv\Scripts\activate
    # Linux/Mac
    source venv/bin/activate
    
    pip install -r requirements.txt
    
    # Initialize Database (if using local SQLite)
    python create_db_and_seed.py
    
    # Run Server
    uvicorn main:app --reload --port 8000
    ```
    See [backend/README.md](backend/README.md) for detailed configuration.

3.  **Frontend Setup:**
    ```bash
    cd frontend
    npm install
    npm run dev
    ```
    The application will be available at `http://localhost:3000`.

## Demo Credentials

| Role              | Username       | Password |
| :---------------- | :------------- | :------- |
| HR Manager        | Emily Blunt    | HRM1     |
| Accounts Manager  | Sarah Connor   | AM1      |
| Employee          | John Krasinski | HRE1     |

## API Documentation

The backend provides interactive API documentation:
-   **Swagger UI**: `http://localhost:8000/docs`
-   **ReDoc**: `http://localhost:8000/redoc`

Refer to [backend/API_ENDPOINTS.md](backend/API_ENDPOINTS.md) for endpoint details.

## Deployment

The application is containerized using Docker. Deployment scripts for Google Cloud are available in the root directory:
-   `deploy.ps1`: Windows PowerShell deployment script.
-   `cloudbuild.yaml`: Google Cloud Build configuration.

See `implementation_plans/GCP_DEPLOYMENT_PLAN.md` for deployment procedures.

## Contributing

Please refer to [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md) for guidelines on code style, commit messages, and pull requests.

## License

Proprietary Software - Karyam.ai © 2026. All rights reserved.
