from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    # Google Cloud / Gemini
    gemini_api_key: str = ""
    firestore_project_id: str = ""
    google_maps_api_key: str = ""
    cloud_storage_bucket: str = ""

    # Frontend URL
    cors_origins: list[str] = ["http://localhost:5173"]

    # Pydantic v2 configuration
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


settings = Settings()