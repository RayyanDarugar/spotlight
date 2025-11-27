import logging
from typing import Optional
from elasticsearch import Elasticsearch
from elasticsearch.helpers import bulk

from app.core.config import settings

logger = logging.getLogger(__name__)

es_client = Elasticsearch([str(settings.elasticsearch_url)])


def ensure_indices():
    """Create Elasticsearch indices if they don't exist"""
    indices = {
        "topics": {
            "mappings": {
                "properties": {
                    "title": {"type": "text", "analyzer": "standard"},
                    "summary": {"type": "text"},
                    "region": {"type": "keyword"},
                    "tags": {"type": "keyword"},
                    "slug": {"type": "keyword"},
                }
            }
        },
        "posts": {
            "mappings": {
                "properties": {
                    "content": {"type": "text"},
                    "author_handle": {"type": "keyword"},
                    "platform": {"type": "keyword"},
                    "tags": {"type": "keyword"},
                }
            }
        },
    }

    for index_name, index_config in indices.items():
        if not es_client.indices.exists(index=index_name):
            es_client.indices.create(index=index_name, body=index_config)
            logger.info(f"Created index: {index_name}")


def index_topic(topic_id: int, title: str, summary: str, region: str, tags: list[str], slug: str):
    """Index a topic in Elasticsearch"""
    ensure_indices()
    doc = {
        "id": topic_id,
        "title": title,
        "summary": summary,
        "region": region,
        "tags": tags,
        "slug": slug,
    }
    es_client.index(index="topics", id=topic_id, document=doc)
    logger.info(f"Indexed topic: {topic_id}")


def index_social_post(
    post_id: int,
    content: str,
    author_handle: str,
    platform: str,
    tags: list[str],
    url: str,
):
    """Index a social post in Elasticsearch"""
    ensure_indices()
    doc = {
        "id": post_id,
        "content": content,
        "author_handle": author_handle,
        "platform": platform,
        "tags": tags,
        "url": url,
    }
    es_client.index(index="posts", id=post_id, document=doc)
    logger.info(f"Indexed post: {post_id}")


def delete_topic(topic_id: int):
    """Delete a topic from Elasticsearch"""
    try:
        es_client.delete(index="topics", id=topic_id)
        logger.info(f"Deleted topic: {topic_id}")
    except Exception as e:
        logger.error(f"Error deleting topic {topic_id}: {e}")


def delete_social_post(post_id: int):
    """Delete a social post from Elasticsearch"""
    try:
        es_client.delete(index="posts", id=post_id)
        logger.info(f"Deleted post: {post_id}")
    except Exception as e:
        logger.error(f"Error deleting post {post_id}: {e}")

