# Karyam.ai — Authenticated Employee AI Assistant

An intelligent, context-aware AI assistant built into the **Karyam.ai** enterprise platform. The system dynamically detects employee authentication sessions to provide personalized, real-time organizational assistance (HR records, role insights, department data) while seamlessly supporting public visitors with knowledge base retrieval.

## Key Highlights & Architecture

* **Dual Routing Pipeline:**

  * **Public Mode (`/public/chat`):** RAG-based knowledge retrieval answering platform queries, FAQs, and company policies.
  * **Authenticated Mode (`/employee/chat`):** Secured by JWT Bearer authentication, dynamically retrieving live database records (roles, departments, attendance, leaves) to provide personalized responses.

* **Context Grounding:** Live employee profile injection through SQLModel/PostgreSQL before triggering reasoning engines.

* **Robust Offline Fallback Engine:** Features deterministic fallback layers to ensure grounded responses even during offline states or external LLM API downtime.

* **Frontend Dual Handshake:** Client-side token resolution via `localStorage` (`karyam_auth_token`) with seamless 401 fallback handling.

## Tech Stack

| **Layer**          | **Technology**                                                |
| ------------------ | ------------------------------------------------------------- |
| **Frontend**       | Next.js, React 19, TypeScript, Tailwind CSS, Lucide Icons     |
| **Backend API**    | FastAPI (Python), SQLModel, Pydantic, Uvicorn                 |
| **Database**       | PostgreSQL                                                    |
| **AI / LLM Layer** | Groq API (`llama-3.3-70b-versatile`), RAG Knowledge Retrieval |
| **Authentication** | JWT Bearer Tokens, RBAC                                       |

## Project Structure

```text
karyamai/
├── backend/
│   ├── routes/
│   │   ├── auth_routes.py             # User authentication and token issuance
│   │   ├── employee_chat_routes.py    # Authenticated employee assistant endpoint
│   │   └── chat.py                    # Public chatbot endpoint
│   ├── services/
│   │   ├── employee_assistant_service.py  # LLM inference & fallback logic
│   │   ├── employee_context_service.py    # Live database context extraction
│   │   └── rag_service.py                 # Document indexing & RAG retrieval
│   ├── models/                        # SQLModel database schemas
│   ├── data/knowledge_base.txt        # Enterprise knowledge corpus
│   └── main.py                        # FastAPI application entrypoint
└── frontend/
    └── src/
        ├── components/
        │   └── AIChatbot.tsx          # Chatbot component with token-aware routing
        ├── contexts/
        │   └── AuthContext.tsx        # Authentication state & session management
        └── lib/
            └── api.ts                 # API client utilities
```

## Quickstart & Setup

### 1. Backend Setup

```bash
# Navigate to backend
cd backend

# Create and activate virtual environment
python -m venv venv

# Windows PowerShell
.\venv\Scripts\Activate.ps1

# macOS/Linux
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the FastAPI server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Swagger UI will be accessible at:

`http://localhost:8000/docs`

### 2. Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install --legacy-peer-deps

# Start Next.js development server
npm run dev
```

The application will be running at:

`http://localhost:3000`

## Demo Test Credentials

| **Role**     | **Name**      | **Login Code** | **Default Capabilities**                              |
| ------------ | ------------- | -------------- | ----------------------------------------------------- |
| **Employee** | Aakif Khan    | `AE1`          | Employee profile, attendance lookup, personal queries |
| **Manager**  | Saurabh Gupta | `AM1`          | Departmental overview, approvals, employee context    |
| **Admin**    | Ganesh Sharma | `ABC123`       | Full administrative & system operations               |
