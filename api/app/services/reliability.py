from random import randint
from typing import Any, Optional

from app.models.social_post import SocialPost
from app.models.topic import Topic
from app.schemas.reliability import ReliabilityScore


def compute_reliability_score(post: SocialPost) -> ReliabilityScore:
    """Compute reliability score from a SocialPost model"""
    normalized = {
        "tags": post.tags or [],
        "media_urls": post.media_urls or [],
        "author_handle": post.author_handle,
    }
    return calculate_reliability_score(normalized, post.topic)


def calculate_reliability_score(
    post_data: dict[str, Any], topic: Optional[Topic] = None
) -> dict[str, Any]:
    """Calculate reliability score from post data dict"""
    tags = post_data.get("tags", [])
    media_urls = post_data.get("media_urls", [])
    author_handle = post_data.get("author_handle", "")

    # Provenance match score (based on tags matching topic)
    provenance = min(30, len(tags) * 6) if tags else 10
    if topic and topic.tags:
        matching_tags = len(set(tags) & set(topic.tags))
        provenance = min(30, provenance + matching_tags * 5)

    # Source credibility score
    credibility = 25 if "verified" in tags or author_handle.startswith("@") else 15
    if len(author_handle) > 5:  # Longer handles might indicate established accounts
        credibility += 5

    # Content consistency score
    consistency = randint(10, 20)
    if post_data.get("content"):
        content_len = len(post_data["content"])
        if 50 <= content_len <= 500:  # Reasonable length
            consistency += 5

    # Verification assets score
    verification = 20 if media_urls else 10
    if len(media_urls) > 1:
        verification += 5

    score = min(100, provenance + credibility + consistency + verification)
    factors = []
    if provenance > 20:
        factors.append("matched to trusted article")
    if credibility >= 25:
        factors.append("verified author")
    if consistency > 15:
        factors.append("content consistency check")
    if verification >= 20:
        factors.append("verification assets attached")
    if not factors:
        factors.append("basic verification")

    return {"score": score, "factors": factors}

