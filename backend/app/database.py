"""
MongoDB connection lifecycle, powered by Motor (async driver) + Beanie (ODM).

Beanie gives us Pydantic-native document models with async query methods,
which keeps the `models/` layer declarative and avoids hand-rolled
serialization code scattered across services.
"""
import logging

from beanie import init_beanie
from motor.motor_asyncio import AsyncIOMotorClient
from app.models.analysis import Analysis

from app.config import settings

logger = logging.getLogger("automalx.database")

_client: AsyncIOMotorClient | None = None


async def connect_to_mongo() -> None:
    """Open the Mongo client and register all Beanie document models.

    New document models added in later modules (Analysis, Report, YaraRule,
    AuditLog) must be imported and added to the `document_models` list below.
    """
    global _client

    # Import models lazily to avoid circular imports at module load time.
    from app.models.user import User

    _client = AsyncIOMotorClient(settings.MONGO_URI)
    database = _client[settings.MONGO_DB_NAME]

    document_models = [
        User,
        Analysis
        # Analysis, Report, YaraRule, AuditLog will be appended here
        # as their modules are implemented.
    ]

    await init_beanie(database=database, document_models=document_models)
    logger.info("Connected to MongoDB database '%s'", settings.MONGO_DB_NAME)


async def close_mongo_connection() -> None:
    global _client
    if _client is not None:
        _client.close()
        logger.info("MongoDB connection closed")
