from typing import Optional
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.ad import Ad
from app.schemas.ad import AdRead

router = APIRouter(prefix="/ads", tags=["ads"])


@router.get("", response_model=list[AdRead])
def get_ads(
    placement: Optional[str] = Query(None),
    active: Optional[bool] = Query(None),
    db: Session = Depends(get_db),
):
    query = db.query(Ad)
    if placement:
        query = query.filter(Ad.placement == placement)
    if active is not None:
        query = query.filter(Ad.active == active)
    return query.all()

