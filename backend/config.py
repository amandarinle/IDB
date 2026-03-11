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