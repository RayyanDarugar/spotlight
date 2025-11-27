import logging
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.topic import Topic
from app.models.social_post import SocialPost
from app.workers.scrapers import scrape_twitter, scrape_tiktok_via_apify, normalize_social_post
from app.services.reliability import calculate_reliability_score
from app.services.elasticsearch import index_social_post

logger = logging.getLogger(__name__)


def scrape_topic(topic_slug: str, db: Session) -> None:
    """Scrape social media posts for a topic"""
    logger.info(f"Starting scrape for topic: {topic_slug}")
    
    topic = db.query(Topic).filter(Topic.slug == topic_slug).first()
    if not topic:
        logger.error(f"Topic not found: {topic_slug}")
        return

    # Extract hashtags from topic tags
    hashtags = [tag.replace(" ", "") for tag in topic.tags if tag]
    
    all_posts = []
    
    # Scrape from different platforms
    for hashtag in hashtags[:3]:  # Limit to first 3 hashtags
        twitter_posts = scrape_twitter(hashtag, max_results=5)
        all_posts.extend(twitter_posts)
        
        # TikTok via Apify (async, handled separately)
        scrape_tiktok_via_apify(hashtag, max_results=5)

    # Normalize and save posts
    for raw_post in all_posts:
        normalized = normalize_social_post(raw_post, raw_post["platform"])
        
        # Check if post already exists
        existing = (
            db.query(SocialPost)
            .filter(
                SocialPost.platform == normalized["platform"],
                SocialPost.post_id == normalized["post_id"]
            )
            .first()
        )
        
        if existing:
            continue

        # Calculate reliability score
        score_result = calculate_reliability_score(normalized, topic)
        
        # Create social post
        social_post = SocialPost(
            platform=normalized["platform"],
            post_id=normalized["post_id"],
            url=normalized["url"],
            author_handle=normalized["author_handle"],
            timestamp=normalized["timestamp"],
            embed_html=normalized["embed_html"],
            media_urls=normalized.get("media_urls", []),
            tags=normalized.get("tags", []),
            reliability_score=score_result["score"],
            topic_id=topic.id,
        )
        db.add(social_post)
        db.commit()
        db.refresh(social_post)
        
        # Index in Elasticsearch
        index_social_post(
            post_id=social_post.id,
            content=normalized.get("content", ""),
            author_handle=normalized["author_handle"],
            platform=normalized["platform"],
            tags=normalized.get("tags", []),
            url=normalized["url"],
        )
        
        logger.info(f"Saved post: {social_post.id}")

    logger.info(f"Completed scrape for topic: {topic_slug}")

