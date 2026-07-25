# AutoMalX — Automated Malware Analysis & Threat Intelligence Platform

Static-analysis-only platform for Windows PE files (`.exe`, `.dll`, `.sys`,
`.scr`). The application never executes uploaded samples.

> **Status:** Module 1 of 13 complete — User Authentication.
> See [`docs/PROGRESS.md`](docs/PROGRESS.md) for the full module checklist.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite), Tailwind CSS, Axios, React Router, Chart.js |
| Backend | FastAPI, Python 3.12, Beanie ODM, JWT (python-jose), bcrypt |
| Database | MongoDB |
| Analysis (Module 3+) | pefile, yara-python, python-magic, lief |
| Reporting (Module 13) | ReportLab |
| Containerization | Docker, Docker Compose |

## Project structure

```
automalx/
├── backend/
│   ├── app/
│   │   ├── routers/       # HTTP endpoints — thin, delegate to services/
│   │   ├── services/      # Business logic
│   │   ├── models/        # Beanie (MongoDB) document schemas
│   │   ├── schemas/       # Pydantic request/response contracts
│   │   ├── utils/         # Pure helper functions (hashing, JWT)
│   │   ├── middleware/    # Rate limiting, global error handlers
│   │   ├── config.py      # Centralized settings (env-driven)
│   │   ├── database.py    # Mongo connection lifecycle
│   │   ├── dependencies.py# Shared FastAPI dependencies (auth guard)
│   │   └── main.py        # App entrypoint — wires everything together
│   ├── tests/
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── pages/          # Route-level components
│   │   ├── components/     # Reusable UI + layout
│   │   ├── context/        # AuthContext (global auth state)
│   │   ├── services/       # Axios instance + API call wrappers
│   │   └── hooks/          # (reserved for Module 2+)
│   ├── Dockerfile
│   └── .env.example
└── docker-compose.yml
```

## Running locally (without Docker)

**Backend**
```bash
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# generate a real secret:
python -c "import secrets; print(secrets.token_hex(32))"
# paste it into .env as JWT_SECRET_KEY, then start Mongo separately, then:
uvicorn app.main:app --reload
```
API docs: http://localhost:8000/docs

**Frontend**
```bash
cd frontend
npm install
npm run dev
```
App: http://localhost:5173

## Running with Docker Compose

```bash
cp backend/.env.example backend/.env   # then set a real JWT_SECRET_KEY
docker compose up --build
```

## Testing

```bash
cd backend
pip install -r requirements.txt
pytest tests/ -v
```

## Security notes (Module 1)

- Passwords hashed with bcrypt (cost factor 12, configurable).
- JWT access tokens (60 min) + refresh tokens (7 days), `HS256`.
- Login/register/refresh are rate-limited (5/min/IP) against brute force.
- Login and registration return deliberately generic error messages to
  avoid user-enumeration; failed lookups run a dummy hash comparison to
  reduce timing-based enumeration.
- Password policy enforced server-side (schema validator), not just in
  the UI: 10+ chars, upper, lower, digit, special character.
- Global exception handler prevents stack traces / internal errors from
  reaching the client.
- **Known tradeoff:** access/refresh tokens are stored in `localStorage`
  on the frontend, which is the conventional approach for a JWT-bearer
  SPA but is readable by any script if the app ever has an XSS bug. A
  hardened alternative is httpOnly cookies + CSRF tokens; flagging this
  now so it's a deliberate choice to revisit before a real production
  deployment, not an oversight.
