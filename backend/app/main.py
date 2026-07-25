
import logging
from contextlib import asynccontextmanager
from app.routers import analysis

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded

from app.config import settings
from app.database import close_mongo_connection, connect_to_mongo
from app.middleware.error_handler import register_exception_handlers
from app.middleware.rate_limit import limiter
from app.routers import auth, users
from app.upload.routes import router as upload_router
from app.routers import history

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    await connect_to_mongo()
    yield
    await close_mongo_connection()


app = FastAPI(
    title=settings.APP_NAME,
    description="Automated Malware Analysis & Threat Intelligence Platform (static analysis only)",
    version="0.1.0",
    lifespan=lifespan,
)

# --- Rate limiting ---
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# --- CORS ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PATCH", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
)

# --- Global error handlers ---
register_exception_handlers(app)

# --- Routers ---
app.include_router(auth.router, prefix=settings.API_V1_PREFIX)
app.include_router(users.router, prefix=settings.API_V1_PREFIX)
app.include_router(upload_router, prefix=settings.API_V1_PREFIX)
from app.routers import reports
from app.routers import dashboard
# Module 2+ routers (dashboard, upload, analysis, yara, threat-intel,
# reports) will be included here in the same pattern.


app.include_router(
    reports.router,
    prefix=settings.API_V1_PREFIX
)
app.include_router(
    analysis.router,
    prefix="/api/v1",
)
app.include_router(
    history.router,
    prefix="/api/v1"
)
app.include_router(
    dashboard.router,
    prefix=settings.API_V1_PREFIX,
)
@app.get("/health", tags=["System"])
async def health_check():
    return {"status": "ok", "service": settings.APP_NAME}
