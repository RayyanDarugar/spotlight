from sqlalchemy import Boolean, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


class Ad(Base):
    organization: Mapped[str] = mapped_column(String(255))
    copy: Mapped[str] = mapped_column(Text)
    cta_label: Mapped[str] = mapped_column(String(120))
    cta_url: Mapped[str] = mapped_column(String(512))
    placement: Mapped[str] = mapped_column(String(50), default="bottom")  # "sidebar" or "bottom"
    active: Mapped[bool] = mapped_column(Boolean, default=True)

