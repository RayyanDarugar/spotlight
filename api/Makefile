VENV?=.venv
PYTHON?=$(VENV)/bin/python
PIP?=$(VENV)/bin/pip

.PHONY: venv install dev lint fmt test migrate

venv:
	python3 -m venv $(VENV)

install: venv
	$(PIP) install -e ".[dev]"

dev:
	$(PYTHON) -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

lint:
	$(VENV)/bin/ruff check app

fmt:
	$(VENV)/bin/ruff format app

test:
	$(VENV)/bin/pytest

migrate:
	$(VENV)/bin/alembic upgrade head

