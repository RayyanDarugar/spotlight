from datetime import datetime
from typing import Optional, TYPE_CHECKING

from sqlalchemy import DateTime, ForeignKey, String, Text, Boolean
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base

if TYPE_CHECKING:
    from app.models.topic import Topic


class Article(Base):
    title: Mapped[str] = mapped_column(String(255))
    source: Mapped[str] = mapped_column(String(255))
    url: Mapped[str] = mapped_column(String(512))
    summary: Mapped[str] = mapped_column(Text)
    publication_date: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True))
    full_text: Mapped[Optional[str]] = mapped_column(Text)
    paywalled: Mapped[bool] = mapped_column(Boolean, default=False)

    topic_id: Mapped[Optional[int]] = mapped_column(ForeignKey("topic.id"), nullable=True)
    topic: Mapped[Optional["Topic"]] = relationship(back_populates="articles")

