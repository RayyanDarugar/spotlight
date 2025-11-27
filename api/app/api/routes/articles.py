from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.article import Article
from app.schemas.article import ArticleRead

router = APIRouter(prefix="/articles", tags=["articles"])


@router.get("", response_model=list[ArticleRead])
def search_articles(
    q: str = Query(..., min_length=3),
    db: Session = Depends(get_db),
):
    """Search articles by title or source"""
    query = db.query(Article).filter(
        Article.title.ilike(f"%{q}%") | Article.source.ilike(f"%{q}%")
    )
    return query.limit(20).all()

