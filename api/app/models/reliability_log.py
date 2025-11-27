from typing import TYPE_CHECKING, Optional

from sqlalchemy import ForeignKey, Float, String
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base

if TYPE_CHECKING:
    from app.models.social_post import SocialPost


class ReliabilityLog(Base):
    social_post_id: Mapped[int] = mapped_column(ForeignKey("socialpost.id"), index=True)
    score: Mapped[float] = mapped_column(Float)
    factors: Mapped[dict] = mapped_column(JSONB)
    notes: Mapped[Optional[str]] = mapped_column(String(512))

    social_post = relationship("SocialPost")

