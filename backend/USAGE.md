# Backend Usage Guide

This document explains how teammates should run, configure, test, and reuse the Phase II backend for DiverseDishes.

## What This Backend Provides

The backend is a Flask API backed by SQLAlchemy models and a PostgreSQL-compatible database.

It exposes three primary models:

- `restaurants`
- `heritages`
- `dishes`

It also manages the many-to-many relationships between them:

- `restaurant_heritages`
- `restaurant_dishes`
- `dish_heritages`

The API is designed to support dynamic React model pages and instance pages.

## Main Files

- `main.py`: Flask app factory and app entrypoint
- `config.py`: environment-driven configuration
- `models/`: SQLAlchemy models and association tables
- `routes/`: API endpoints
- `serializers.py`: JSON response formatting
- `services/importer.py`: database seeding and remote import logic
- `services/culture_config.py`: curated cuisine/community mapping
- `tests/`: backend pytest coverage

## Environment Setup

Create a local `backend/.env` file. Do not commit this file.

Example:

```env
DATABASE_URL=postgresql://USERNAME:PASSWORD@HOST:5432/postgres
YELP_API_KEY=YOUR_YELP_KEY
ENABLE_REMOTE_IMPORTS=true
REFRESH_REMOTE_DATA=false
REMOTE_CACHE_ENABLED=true
AUTO_SEED=true
```

Notes:

- `DATABASE_URL` should point to your PostgreSQL database, such as Supabase or AWS RDS.
- `YELP_API_KEY` is required only for live Yelp imports.
- `ENABLE_REMOTE_IMPORTS=true` allows external API enrichment.
- `REFRESH_REMOTE_DATA=false` keeps repeated seeds fast by reusing existing DB records.
- `REMOTE_CACHE_ENABLED=true` stores remote responses under `backend/.cache/remote`.

## Install Dependencies

From the project root:

```bash
python -m pip install -r backend/requirements.txt
```

## Run The Backend

From the project root:

```bash
cd backend
python main.py
```

The backend listens on:

```text
http://localhost:5000
```

## Seed The Database

To create tables and populate the initial dataset:

```bash
cd backend
python seed.py
```

Recommended behavior:

- Use normal `python seed.py` for day-to-day work
- Use `REFRESH_REMOTE_DATA=true python seed.py` only when you explicitly want to refetch external data

Example:

```bash
cd backend
REFRESH_REMOTE_DATA=true python seed.py
```

If you want the fastest possible seed run during development:

```bash
cd backend
ENABLE_REMOTE_IMPORTS=false python seed.py
```

## API Endpoints

Test endpoint:

- `GET /test`

Restaurant endpoints:

- `GET /api/restaurants?page=1&per_page=12`
- `GET /api/restaurants/<id>`
- `GET /api/restaurants/slug/<slug>`

Heritage endpoints:

- `GET /api/heritages?page=1&per_page=12`
- `GET /api/heritages/<id>`
- `GET /api/heritages/slug/<slug>`

Dish endpoints:

- `GET /api/dishes?page=1&per_page=12`
- `GET /api/dishes/<id>`
- `GET /api/dishes/slug/<slug>`

List responses always include:

- `items`
- `page`
- `per_page`
- `total_items`
- `total_pages`

Detail responses include full attributes plus related entities from the other two models.

## Run Tests

Backend tests:

```bash
pytest backend/tests
```

Existing frontend stats tests:

```bash
node --test tests/*_tests.mjs
```

Full local test flow from the project root:

```bash
make test
```

## Expected Workflow For Teammates

If you are working on frontend integration:

1. Pull the latest repo.
2. Create your own `backend/.env`.
3. Start the backend with `python main.py`.
4. Use the `/api/...` endpoints from React.

If you are working on deployment:

1. Add `DATABASE_URL` and `YELP_API_KEY` as deployment environment variables.
2. Make sure the deployed backend can reach the PostgreSQL instance.
3. Run `python seed.py` once in the deployed environment if the database is empty.

If you are working on data refresh:

1. Keep `REFRESH_REMOTE_DATA=false` for normal use.
2. Turn it on only when you want to update remote imports.
3. Avoid repeated full refreshes because external APIs are slower and rate-limited.

## Important Notes

- The database should be PostgreSQL in deployed environments.
- SQLite is only a local fallback if `DATABASE_URL` is missing.
- `backend/.env` is intentionally ignored by git.
- The current importer is optimized for repeatable development and grading, not for continuous background crawling.
- The `restaurant_dishes` relationship means "related dishes from the same culinary tradition"; it does not guarantee a restaurant literally serves every linked dish.


### .env example
DATABASE_URL=<url here>

YELP_API_KEY=(<key here>)

REQUEST_TIMEOUT_SECONDS=30
YELP_SEARCH_LIMIT=50         
ENABLE_REMOTE_IMPORTS=true
REFRESH_REMOTE_DATA=false
REMOTE_CACHE_ENABLED=true
REMOTE_CACHE_DIR=.cache/remote
AUTO_SEED=true
MEALDB_AREA_LIMIT=50
ENRICH_DISH_WIKIPEDIA=true
ENRICH_DISH_MEALDB=true
ENRICH_RESTAURANT_YELP=true
CORS_ORIGINS=*

### config.py example
import os

class Config:
    # Database
    SQLALCHEMY_DATABASE_URI = os.getenv(
        "DATABASE_URL", "sqlite:///dev.db"
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # External API
    YELP_API_KEY = os.getenv("YELP_API_KEY", "")
    REQUEST_TIMEOUT_SECONDS = int(os.getenv("REQUEST_TIMEOUT_SECONDS", "30"))
    YELP_SEARCH_LIMIT = int(os.getenv("YELP_SEARCH_LIMIT", "50"))  # <-- added

    # Seeder / Importer settings
    ENABLE_REMOTE_IMPORTS = os.getenv("ENABLE_REMOTE_IMPORTS", "true").lower() == "true"
    REFRESH_REMOTE_DATA = os.getenv("REFRESH_REMOTE_DATA", "false").lower() == "true"
    REMOTE_CACHE_ENABLED = os.getenv("REMOTE_CACHE_ENABLED", "true").lower() == "true"
    REMOTE_CACHE_DIR = os.getenv("REMOTE_CACHE_DIR", ".cache/remote")
    AUTO_SEED = os.getenv("AUTO_SEED", "true").lower() == "true"

    # MealDB / Dish enrichment
    MEALDB_AREA_LIMIT = int(os.getenv("MEALDB_AREA_LIMIT", "50"))
    ENRICH_DISH_WIKIPEDIA = os.getenv("ENRICH_DISH_WIKIPEDIA", "true").lower() == "true"
    ENRICH_DISH_MEALDB = os.getenv("ENRICH_DISH_MEALDB", "true").lower() == "true"

    # Restaurant enrichment
    ENRICH_RESTAURANT_YELP = os.getenv("ENRICH_RESTAURANT_YELP", "true").lower() == "true"

    # CORS
    CORS_ORIGINS = os.getenv("CORS_ORIGINS", "*")

    # API pagination
    API_PAGE_SIZE_DEFAULT = int(os.getenv("API_PAGE_SIZE_DEFAULT", "12"))
    API_PAGE_SIZE_MAX = int(os.getenv("API_PAGE_SIZE_MAX", "50"))
