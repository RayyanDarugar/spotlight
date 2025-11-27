import logging

from app.db.session import SessionLocal
from app.workers.tasks import scrape_topic

logger = logging.getLogger(__name__)


def enqueue_scrape_job(topic_slug: str) -> None:
    logger.info("Scrape job queued for topic %s", topic_slug)
    db = SessionLocal()
    try:
        scrape_topic(topic_slug, db)
    finally:
        db.close()

