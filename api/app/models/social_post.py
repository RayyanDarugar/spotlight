from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import ForeignKey, String, Text, Float, DateTime
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base

if TYPE_CHECKING:
    from app.models.topic import Topic
    from app.models.curation import Curation


class SocialPost(Base):
    topic_id: Mapped[int] = mapped_column(ForeignKey("topic.id"), index=True)
    platform: Mapped[str] = mapped_column(String(50))
    post_id: Mapped[str] = mapped_column(String(255), unique=True)
    url: Mapped[str] = mapped_column(String(512))
    author_handle: Mapped[str] = mapped_column(String(255))
    timestamp: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    embed_html: Mapped[str] = mapped_column(Text)
    media_urls: Mapped[list[str]] = mapped_column(JSONB, default=list)
    reliability_score: Mapped[float] = mapped_column(Float, default=0.0)
    tags: Mapped[list[str]] = mapped_column(JSONB, default=list)

    topic = relationship("Topic", back_populates="social_posts")
    curations = relationship("Curation", secondary="curation_social_post", back_populates="social_posts")

