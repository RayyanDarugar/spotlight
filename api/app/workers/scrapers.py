import logging
import requests
from typing import Optional
from datetime import datetime

from app.core.config import settings

logger = logging.getLogger(__name__)


def scrape_twitter(hashtag: str, max_results: int = 10) -> list[dict]:
    """Scrape Twitter/X posts by hashtag"""
    if not settings.twitter_bearer_token:
        logger.warning("Twitter bearer token not configured")
        return []

    headers = {"Authorization": f"Bearer {settings.twitter_bearer_token}"}
    url = "https://api.twitter.com/2/tweets/search/recent"
    params = {
        "query": f"#{hashtag} -is:retweet",
        "max_results": max_results,
        "tweet.fields": "created_at,author_id,public_metrics",
        "expansions": "author_id",
    }

    try:
        response = requests.get(url, headers=headers, params=params, timeout=10)
        response.raise_for_status()
        data = response.json()
        
        posts = []
        users = {u["id"]: u for u in data.get("includes", {}).get("users", [])}
        
        for tweet in data.get("data", []):
            author = users.get(tweet["author_id"], {})
            posts.append({
                "platform": "twitter",
                "post_id": tweet["id"],
                "url": f"https://twitter.com/i/web/status/{tweet['id']}",
                "author_handle": author.get("username", "unknown"),
                "content": tweet.get("text", ""),
                "timestamp": datetime.fromisoformat(tweet["created_at"].replace("Z", "+00:00")),
                "embed_html": f'<blockquote class="twitter-tweet"><p>{tweet.get("text", "")}</p></blockquote>',
                "tags": [hashtag],
            })
        return posts
    except Exception as e:
        logger.error(f"Twitter scraping error: {e}")
        return []


def scrape_tiktok_via_apify(hashtag: str, max_results: int = 10) -> list[dict]:
    """Scrape TikTok posts via Apify"""
    if not settings.apify_api_token:
        logger.warning("Apify API token not configured")
        return []

    url = "https://api.apify.com/v2/acts/apify~tiktok-scraper/runs"
    headers = {"Authorization": f"Bearer {settings.apify_api_token}"}
    
    payload = {
        "hashtags": [hashtag],
        "resultsLimit": max_results,
    }

    try:
        # Start run
        response = requests.post(url, json=payload, headers=headers, timeout=30)
        response.raise_for_status()
        run_data = response.json()
        run_id = run_data["data"]["id"]

        # Wait for completion (simplified - in production use polling)
        # For now, return empty and let background job handle it
        logger.info(f"Apify run started: {run_id}")
        return []
    except Exception as e:
        logger.error(f"Apify scraping error: {e}")
        return []


def scrape_instagram(hashtag: str, max_results: int = 10) -> list[dict]:
    """Scrape Instagram posts by hashtag (requires Business Account)"""
    if not settings.instagram_app_id or not settings.instagram_app_secret:
        logger.warning("Instagram credentials not configured")
        return []

    # Instagram Graph API requires OAuth and Business Account
    # This is a placeholder - full implementation requires OAuth flow
    logger.info(f"Instagram scraping for #{hashtag} (not implemented)")
    return []


def normalize_social_post(raw_post: dict, platform: str) -> dict:
    """Normalize social post data from various platforms"""
    return {
        "platform": platform,
        "post_id": raw_post.get("post_id", ""),
        "url": raw_post.get("url", ""),
        "author_handle": raw_post.get("author_handle", ""),
        "timestamp": raw_post.get("timestamp", datetime.utcnow()),
        "embed_html": raw_post.get("embed_html", ""),
        "media_urls": raw_post.get("media_urls", []),
        "tags": raw_post.get("tags", []),
        "content": raw_post.get("content", ""),
    }

