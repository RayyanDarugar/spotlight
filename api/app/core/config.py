from functools import lru_cache
from pydantic import AnyHttpUrl, Field
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = Field("Spotlight", alias="APP_NAME")
    app_env: str = Field("development", alias="APP_ENV")
    api_v1_prefix: str = Field("/api", alias="API_V1_PREFIX")
    secret_key: str = Field(..., alias="SECRET_KEY")
    access_token_expire_minutes: int = Field(30, alias="ACCESS_TOKEN_EXPIRE_MINUTES")
    refresh_token_expire_minutes: int = Field(60 * 24 * 7, alias="REFRESH_TOKEN_EXPIRE_MINUTES")
    jwt_algorithm: str = Field("HS256", alias="JWT_ALGORITHM")

    database_url: str = Field(..., alias="DATABASE_URL")
    async_database_url: str = Field(..., alias="ASYNC_DATABASE_URL")

    elasticsearch_url: AnyHttpUrl = Field("http://localhost:9200", alias="ELASTICSEARCH_URL")
    redis_url: str = Field("redis://localhost:6379/0", alias="REDIS_URL")
    aws_s3_bucket: str = Field(..., alias="AWS_S3_BUCKET")
    aws_region: str = Field("us-east-1", alias="AWS_REGION")

    stripe_secret_key: str = Field(..., alias="STRIPE_SECRET_KEY")
    stripe_webhook_secret: str = Field(..., alias="STRIPE_WEBHOOK_SECRET")
    stripe_price_id: str = Field(..., alias="STRIPE_PRICE_ID")
    frontend_url: str = Field("http://localhost:3000", alias="FRONTEND_URL")

    twitter_bearer_token: str = Field("", alias="TWITTER_BEARER_TOKEN")
    instagram_app_id: str = Field("", alias="INSTAGRAM_APP_ID")
    instagram_app_secret: str = Field("", alias="INSTAGRAM_APP_SECRET")
    tiktok_api_key: str = Field("", alias="TIKTOK_API_KEY")
    apify_api_token: str = Field("", alias="APIFY_API_TOKEN")

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"
        case_sensitive = True


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()

