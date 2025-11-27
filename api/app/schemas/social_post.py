from datetime import datetime
from pydantic import BaseModel, HttpUrl, Field


class SocialPostBase(BaseModel):
    platform: str
    post_id: str
    url: HttpUrl
    author_handle: str
    timestamp: datetime
    embed_html: str
    media_urls: list[HttpUrl] = Field(default_factory=list)
    reliability_score: float = 0.0
    tags: list[str] = Field(default_factory=list)


class SocialPostCreate(SocialPostBase):
    topic_id: int


class SocialPostRead(SocialPostBase):
    id: int
    topic_id: int

    class Config:
        from_attributes = True

