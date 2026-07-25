"""
Centralized application configuration.

All environment-driven settings live here so that no other module reads
os.environ directly. This keeps configuration auditable (important for a
security tool) and makes it trivial to override settings in tests via
dependency overrides or environment variables.
"""
from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    # --- App metadata ---
    APP_NAME: str = "AutoMalX"
    APP_ENV: str = "development"
    API_V1_PREFIX: str = "/api/v1"

    # --- Database ---
    MONGO_URI: str = "mongodb://localhost:27017"
    MONGO_DB_NAME: str = "automalx"

    # --- Auth / JWT ---
    JWT_SECRET_KEY: str  # required, no default: must be set via env/.env
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7
    VIRUSTOTAL_API_KEY: str = ""
    ABUSEIPDB_API_KEY: str = ""
    # --- Security ---
    BCRYPT_ROUNDS: int = 12
    ALLOWED_ORIGINS: str = "http://localhost:5173"  # comma-separated in env

    # --- Rate limiting ---
    AUTH_RATE_LIMIT: str = "5/minute"  # applied to login/register endpoints

    # --- File upload (used from Module 3 onward) ---
    MAX_UPLOAD_SIZE_MB: int = 50
    UPLOAD_DIR: str = "./storage/uploads"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    @property
    def cors_origins(self) -> list[str]:
        return [origin.strip() for origin in self.ALLOWED_ORIGINS.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    """Cached settings accessor — avoids re-parsing .env on every import."""
    return Settings()


settings = get_settings()
