# Contributing to Karyam.ai

Thank you for your interest in contributing to Karyam.ai!

---

## Development Setup

See the [README.md](../README.md) for complete setup instructions.

**Quick start:**

```bash
# Backend
cd backend && python -m venv venv && .\venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000

# Frontend
cd frontend && npm install && npm run dev
```

---

## Code Standards

### Python (Backend)
- Follow **PEP 8** style guidelines
- Use **type hints** for all function signatures
- Use **Pydantic** models for request/response validation
- Place business logic in `services/`, not in route handlers

### TypeScript (Frontend)
- **Strict type checking** enabled
- Use **Prettier** for formatting
- Components go in `components/`, pages in `app/`
- API calls go through `lib/api.ts` — never use `fetch` directly

---

## Git Workflow

1. **Branch from `dev`** for all feature work
   - Naming: `feature/new-sidebar`, `fix/login-redirect`, `docs/update-readme`
2. **Commit messages** follow conventional commits:
   - `feat(auth): implement JWT token refresh`
   - `fix(ui): resolve overlap in sidebar`
   - `docs: update deployment guide`
   - `chore: update dependencies`
3. **Pull Requests** into `dev` with a clear description of changes
4. **Direct commits to `main`** are only for critical hotfixes or documentation

---

## Project Structure Rules

- **Routes** (`backend/routes/`): HTTP endpoint handlers only. Keep them thin.
- **Models** (`backend/models/`): SQLModel database schemas.
- **Services** (`backend/services/`): Business logic and external integrations.
- **Schemas** (`backend/schemas.py`): Pydantic request/response models.
- **Components** (`frontend/src/components/`): Reusable UI components.
- **Pages** (`frontend/src/app/`): Next.js page components.

---

## Reporting Issues

Use the [GitHub Issues](https://github.com/DeepsoftAI-Tech/karyamai/issues) tracker:
- For **bugs**: Include reproduction steps, expected vs actual behavior, and browser/OS info
- For **features**: Describe the use case and proposed solution
