# Spotlight API

FastAPI + PostgreSQL backend powering the Spotlight underreported news platform.

## Stack

- FastAPI with modular routers (`app/api/routes`)
- SQLAlchemy 2.0 ORM + Alembic migrations
- PostgreSQL + Redis (Celery broker)
- Elasticsearch indexing for discovery/search
- Stripe for subscriptions

## Getting Started

```bash
cd api
python -m venv .venv
source .venv/bin/activate
pip install -e .[dev]
cp .env.example .env
alembic upgrade head
uvicorn app.main:app --reload
```

### Environment Variables

See `.env.example` for all required settings covering database URLs, JWT secrets, and third-party keys.

### Useful Commands

```bash
make lint        # ruff
make fmt         # ruff format
make test        # pytest
make dev         # uvicorn autoreload
```

