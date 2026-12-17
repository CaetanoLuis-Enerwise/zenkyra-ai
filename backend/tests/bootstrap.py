"""Environment defaults that must exist before the app is imported.

Settings are validated at import. These values let the test process import the
app; fixtures override them, and the database URL is never connected.
"""

import os

os.environ.setdefault("DATABASE_URL", "postgresql+asyncpg://test:test@localhost:5432/test")
os.environ.setdefault("SECRET_KEY", "test-secret-key-test-secret-key-0123456789")
os.environ.setdefault("GEMINI_API_KEY", "test-not-a-real-key")
os.environ.pop("ZENKYRA_SERVICE_TOKEN", None)
os.environ.pop("PUBLIC_SIGNUP_ENABLED", None)

READY = "SECRET_KEY" in os.environ
