from typing import TYPE_CHECKING, Optional
from datetime import datetime

from sqlalchemy import Column, ForeignKey, Table, Text, DateTime
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base

if TYPE_CHECKING:
    from app.models.topic import Topic
    from app.models.article import Article
    from app.models.user import User
    from app.models.social_post import SocialPost

curation_social_post = Table(
    "curation_social_post",
    Base.metadata,
    Column("curation_id", ForeignKey("curation.id"), primary_key=True),
    Column("social_post_id", ForeignKey("socialpost.id"), primary_key=True),
)


class Curation(Base):
    topic_id: Mapped[int] = mapped_column(ForeignKey("topic.id"))
    article_id: Mapped[int] = mapped_column(ForeignKey("article.id"))
    curator_id: Mapped[int] = mapped_column(ForeignKey("user.id"))
    notes: Mapped[Optional[str]] = mapped_column(Text)
    published_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True))

    topic = relationship("Topic", back_populates="curations")
    article = relationship("Article")
    curator = relationship("User", back_populates="curations")
    social_posts = relationship(
        "SocialPost",
        secondary=curation_social_post,
        back_populates="curations",
    )

