from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field

from app.schemas.social_post import SocialPostRead


class CurationBase(BaseModel):
    topic_id: int
    article_id: int
    notes: Optional[str] = None


class CurationCreate(CurationBase):
    social_post_ids: list[int] = Field(default_factory=list)


class CurationRead(CurationBase):
    id: int
    curator_id: int
    published_at: Optional[datetime] = None
    social_posts: list[SocialPostRead] = Field(default_factory=list)

    class Config:
        from_attributes = True

