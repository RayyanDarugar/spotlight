from datetime import datetime
from enum import Enum
from typing import TYPE_CHECKING, Optional

from sqlalchemy import Enum as SqlEnum, String, Text, DateTime, func, Integer
from sqlalchemy.dialects.postgresql import ARRAY
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base

if TYPE_CHECKING:
    from app.models.article import Article
    from app.models.social_post import SocialPost
    from app.models.curation import Curation


class TopicStatus(str, Enum):
    draft = "draft"
    published = "published"


class Topic(Base):
    title: Mapped[str] = mapped_column(String(255))
    slug: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    summary: Mapped[str] = mapped_column(Text)
    region: Mapped[str] = mapped_column(String(120))
    tags: Mapped[list[str]] = mapped_column(ARRAY(String), default=list)
    primary_article_id: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    last_updated: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True), server_default=func.now())
    status: Mapped[TopicStatus] = mapped_column(SqlEnum(TopicStatus), default=TopicStatus.draft)
    key_facts: Mapped[list[str]] = mapped_column(ARRAY(Text), default=list)

    primary_article: Mapped[Optional["Article"]] = relationship(
        "Article",
        primaryjoin="foreign(Topic.primary_article_id)==Article.id",
        viewonly=True,
    )
    articles = relationship("Article", back_populates="topic")
    social_posts = relationship("SocialPost", back_populates="topic")
    curations = relationship("Curation", back_populates="topic")

