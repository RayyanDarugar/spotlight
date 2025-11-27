from fastapi import APIRouter, HTTPException, status
from sqlalchemy.orm import Session
from fastapi import Depends

from app.db.session import get_db
from app.models.social_post import SocialPost
from app.schemas.reliability import ReliabilityRequest, ReliabilityScore
from app.services.reliability import compute_reliability_score

router = APIRouter(prefix="/score", tags=["reliability"])


@router.get("", response_model=ReliabilityScore)
def score_get(post_id: int, db: Session = Depends(get_db)):
    post = db.query(SocialPost).filter(SocialPost.id == post_id).first()
    if not post:
        raise HTTPException(status.HTTP_404_NOT_FOUND, detail="Post not found")
    return compute_reliability_score(post)


@router.post("", response_model=ReliabilityScore)
def score_post(payload: ReliabilityRequest, db: Session = Depends(get_db)):
    post = db.query(SocialPost).filter(SocialPost.id == payload.social_post_id).first()
    if not post:
        raise HTTPException(status.HTTP_404_NOT_FOUND, detail="Post not found")
    return compute_reliability_score(post)

