from fastapi import APIRouter, Depends, Query, HTTPException
from elasticsearch import Elasticsearch

from app.core.config import settings

router = APIRouter(prefix="/search", tags=["search"])


def get_es_client() -> Elasticsearch:
    # Convert AnyHttpUrl to string
    es_url = str(settings.elasticsearch_url)
    return Elasticsearch(es_url)


@router.get("")
def search(q: str = Query(..., min_length=2), es: Elasticsearch = Depends(get_es_client)):
    try:
        # Check if Elasticsearch is available
        if not es.ping():
            # If Elasticsearch is not available, return empty results
            # This allows the app to work without Elasticsearch in development
            return {"topics": [], "posts": []}
        
        response = es.search(
            index="topics,posts",
            query={
                "multi_match": {
                    "query": q,
                    "fields": ["title^3", "summary", "tags", "author_handle", "content"],
                    "fuzziness": "AUTO",
                }
            },
            size=20,
        )
        
        # Transform Elasticsearch results to match frontend expectations
        hits = response.get("hits", {}).get("hits", [])
        topics = []
        posts = []
        
        for hit in hits:
            source = hit.get("_source", {})
            index_name = hit.get("_index", "")
            
            if index_name == "topics":
                topics.append({
                    "id": hit.get("_id"),
                    "title": source.get("title", ""),
                    "summary": source.get("summary", ""),
                    "slug": source.get("slug", ""),
                    "region": source.get("region", ""),
                    "tags": source.get("tags", []),
                })
            elif index_name == "posts":
                posts.append({
                    "id": hit.get("_id"),
                    "author_handle": source.get("author_handle", ""),
                    "platform": source.get("platform", ""),
                    "content": source.get("content", ""),
                    "url": source.get("url", ""),
                })
        
        return {"topics": topics, "posts": posts}
    except Exception as e:
        # If Elasticsearch fails, return empty results instead of error
        # This allows the app to work without Elasticsearch in development
        return {"topics": [], "posts": []}
    finally:
        try:
            es.close()
        except:
            pass

