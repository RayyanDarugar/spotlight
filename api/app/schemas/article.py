from datetime import datetime
from typing import Optional
from pydantic import BaseModel, HttpUrl


class ArticleBase(BaseModel):
    title: str
    source: str
    url: HttpUrl
    summary: str
    publication_date: Optional[datetime] = None
    paywalled: bool = False


class ArticleCreate(ArticleBase):
    full_text: Optional[str] = None


class ArticleRead(ArticleBase):
    id: int
    full_text: Optional[str] = None

    class Config:
        from_attributes = True

