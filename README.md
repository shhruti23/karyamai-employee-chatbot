# Karyam.ai - Corporate Dashboard

A comprehensive corporate dashboard application with HR, Finance, Workstream, and Team management features.

## Project Structure

```
karyamai/
├── backend/           # FastAPI Backend
│   ├── routes/        # API route handlers
│   ├── main.py        # Application entry point
│   ├── schemas.py     # Pydantic models
│   ├── mock_data.py   # In-memory data store
│   ├── auth.py        # Authentication utilities
│   └── config.py      # Configuration settings
│
├── frontend/          # Next.js Frontend
│   ├── src/
│   │   ├── app/       # Next.js pages
│   │   ├── components/# React components
│   │   ├── contexts/  # React contexts
│   │   ├── lib/       # Utilities & API client
│   │   └── types/     # TypeScript types
│   └── ...
```

## Getting Started

### Backend

```bash
cd backend

# Create virtual environment (optional)
python -m venv venv
source venv/bin/activate  # Linux/Mac
# or
.\venv\Scripts\activate   # Windows

# Install dependencies
pip install -r requirements.txt

# Run the server
python main.py
# or
uvicorn main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

The frontend will be available at `http://localhost:3000`

### Landing Page

```bash
cd landing

# Install dependencies
npm install

# Run development server
npm run dev
```

The landing page will be available at `http://localhost:5173`

## Demo Credentials

| Role | Password | User |
| :--- | :--- | :--- |
| Accounts Manager | AM1 | Sarah Connor |
| Accounts Employee | AE1 | Alex Chen |
| Accounts Employee | AE2 | Maria Garcia |
| Accounts Employee | AE3 | James Wilson |
| HR Manager | HRM1 | Emily Blunt |
| HR Employee | HRE1 | John Krasinski |
| HR Employee | HRE2 | Jenna Fischer |

## API Documentation

See [Backend API Endpoints](./backend/API_ENDPOINTS.md) for complete API documentation.

## Features

### Authentication
- JWT-based authentication
- Role-based access control (Manager/Employee)
- Secure login/logout

### HR Module
- Employee directory
- Performance reviews
- Recruitment & candidate tracking
- Onboarding checklists

### Finance Module
- General Ledger & Chart of Accounts
- Accounts Payable & Receivable
- Invoice management
- Budget tracking
- Expense claims & approvals
- Payroll management
- Tax management

### Workstream (Project Management)
- Jira-like project tracking
- Sprint management
- Task board (Kanban)
- Epic & story points
- Team velocity reports

### Corporate
- Team directory
- Calendar & events
- Benefits dashboard

## Tech Stack

**Backend:**
- FastAPI (Python)
- Pydantic for validation
- JWT for authentication
- In-memory data store (mock data)

**Frontend:**
- Next.js 14 (React)
- TypeScript
- Tailwind CSS
- Framer Motion
- Recharts

## License

Proprietary - Karyam.ai © 2026
