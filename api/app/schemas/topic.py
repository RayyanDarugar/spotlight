from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field

from app.models.topic import TopicStatus
from app.schemas.article import ArticleRead
from app.schemas.social_post import SocialPostRead


class TopicBase(BaseModel):
    title: str
    slug: str
    summary: str
    region: str
    tags: list[str] = Field(default_factory=list)
    primary_article_id: Optional[int] = None
    key_facts: list[str] = Field(default_factory=list)
    status: TopicStatus = TopicStatus.draft


class TopicCreate(TopicBase):
    pass


class TopicUpdate(BaseModel):
    title: Optional[str] = None
    slug: Optional[str] = None
    summary: Optional[str] = None
    region: Optional[str] = None
    tags: Optional[list[str]] = None
    primary_article_id: Optional[int] = None
    key_facts: Optional[list[str]] = None
    status: Optional[TopicStatus] = None


class TopicRead(TopicBase):
    id: int
    last_updated: Optional[datetime] = None
    primary_article: Optional[ArticleRead] = None
    articles: list[ArticleRead] = Field(default_factory=list)
    social_posts: list[SocialPostRead] = Field(default_factory=list)

    class Config:
        from_attributes = True

