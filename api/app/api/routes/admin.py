from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.db.session import get_db
from app.models.curation import Curation
from app.schemas.curation import CurationCreate, CurationRead
from app.models.social_post import SocialPost
from app.services.ingestion import enqueue_scrape_job

router = APIRouter(tags=["admin"])


@router.post("/curation", response_model=CurationRead, status_code=status.HTTP_201_CREATED)
def create_curation(
    payload: CurationCreate,
    db: Session = Depends(get_db),
    user=Depends(get_current_user),
):
    curation = Curation(
        topic_id=payload.topic_id,
        article_id=payload.article_id,
        curator_id=user.id,
        notes=payload.notes,
    )
    if payload.social_post_ids:
        posts = (
            db.query(SocialPost)
            .filter(SocialPost.id.in_(payload.social_post_ids))
            .all()
        )
        curation.social_posts = posts
    db.add(curation)
    db.commit()
    db.refresh(curation)
    return curation


@router.post("/scrape", status_code=status.HTTP_202_ACCEPTED)
def trigger_scrape(
    topic_slug: str,
    db: Session = Depends(get_db),
    user=Depends(get_current_user),
):
    from app.workers.tasks import scrape_topic
    
    # Run scraping in background (in production, use Celery/RQ)
    scrape_topic(topic_slug, db)
    return {"status": "queued", "topic": topic_slug}

