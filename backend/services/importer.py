from itertools import cycle
from typing import Optional

from flask import current_app

from extensions import db
from models import Dish, Heritage, Restaurant
from services.culture_config import CULTURE_CONFIG, TEXAS_METROS
from services.external_sources import MealDbClient, MediaWikiClient, RestCountriesClient, YelpClient
from utils import slugify

ALLERGEN_KEYWORDS = {
    "dairy": ["milk", "cheese", "cream", "butter", "yogurt"],
    "egg": ["egg"],
    "peanut": ["peanut"],
    "tree nuts": ["almond", "cashew", "walnut", "pecan", "pistachio", "hazelnut"],
    "soy": ["soy", "tofu", "miso"],
    "gluten": ["wheat", "flour", "bread", "pasta", "noodle"],
    "fish": ["fish", "anchovy", "sardine", "salmon", "tuna", "cod"],
    "shellfish": ["shrimp", "prawn", "crab", "lobster", "clam", "oyster", "mussel"],
    "sesame": ["sesame", "tahini"],
    "legumes": ["chickpea", "lentil", "bean", "pea"],
}


def infer_allergy_concerns(ingredients: list[str], context_texts: Optional[list[str]] = None) -> Optional[str]:
    found = []
    searchable_texts = [i.lower() for i in ingredients or []]
    searchable_texts.extend((text or "").lower() for text in (context_texts or []))

    for label, keywords in ALLERGEN_KEYWORDS.items():
        if any(any(keyword in text for keyword in keywords) for text in searchable_texts):
            found.append(label.title())
    return ", ".join(found) if found else None


def build_clients():
    timeout_seconds = current_app.config["REQUEST_TIMEOUT_SECONDS"]
    cache_enabled = current_app.config["REMOTE_CACHE_ENABLED"]
    cache_dir = current_app.config["REMOTE_CACHE_DIR"]
    return {
        "yelp": YelpClient(
            current_app.config.get("YELP_API_KEY", ""),
            timeout_seconds=timeout_seconds,
            cache_dir=f"{cache_dir}/yelp",
            cache_enabled=cache_enabled,
        ),
        "countries": RestCountriesClient(
            timeout_seconds=timeout_seconds,
            cache_dir=f"{cache_dir}/countries",
            cache_enabled=cache_enabled,
        ),
        "wiki": MediaWikiClient(
            timeout_seconds=timeout_seconds,
            cache_dir=f"{cache_dir}/wiki",
            cache_enabled=cache_enabled,
        ),
        "mealdb": MealDbClient(
            timeout_seconds=timeout_seconds,
            cache_dir=f"{cache_dir}/mealdb",
            cache_enabled=cache_enabled,
        ),
    }


def normalize_cuisine_key(cuisine_name: str) -> str:
    return slugify(cuisine_name).replace("-", "_")


def ensure_unique_slug(model_class, proposed_slug: str, current_id=None) -> str:
    slug = proposed_slug
    suffix = 2
    while True:
        with db.session.no_autoflush:
            existing = model_class.query.filter_by(slug=slug).first()
        if existing is None or existing.id == current_id:
            return slug
        slug = f"{proposed_slug}-{suffix}"
        suffix += 1


def merge_relationship_items(existing_items, new_items):
    for item in new_items:
        if item not in existing_items:
            existing_items.append(item)


def generate_restaurant_copy(cuisine_name: str, metro: str, ordinal: int) -> dict:
    suffixes = ["Kitchen", "Cafe", "House", "Table", "Grill"]
    name = f"{metro} {cuisine_name} {suffixes[ordinal % len(suffixes)]}"
    return {
        "name": name,
        "city": metro,
        "state": "TX",
        "cuisine_label": cuisine_name,
        "heritage_summary": f"{cuisine_name} cuisine with a focus on community-centered dining in {metro}.",
        "rating": round(4.1 + (ordinal % 4) * 0.2, 1),
        "price_level": "$$",
        "address": f"{100 + ordinal} Community Ave, {metro}, TX",
        "phone": f"555-010{ordinal}",
        "website_url": f"https://example.com/{slugify(name)}",
        "image_url": None,
        "menu_image_url": None,
        "short_description": f"{name} highlights {cuisine_name} dishes for diners exploring Texas food cultures.",
        "about_text": f"{name} is part of a curated fallback dataset used when live API imports are unavailable.",
        "signature_experience_text": f"Guests can expect approachable introductions to {cuisine_name} flavors and specialties.",
        "why_go_text": f"Visit {name} to explore how {cuisine_name} food traditions appear across Texas metro areas.",
        "latitude": None,
        "longitude": None,
    }


def _mealdb_ingredients(meal_payload: dict) -> list[str]:
    ingredients = []
    for index in range(1, 21):
        value = (meal_payload.get(f"strIngredient{index}") or "").strip()
        if value:
            ingredients.append(value)
    return ingredients


def upsert_heritage(config_key: str, config: dict, clients: dict) -> Heritage:
    heritage = Heritage.query.filter_by(name=config["name"]).first()
    if heritage is None:
        heritage = Heritage(name=config["name"])
        db.session.add(heritage)

    country_payload = None
    wiki_payload = None
    should_refresh_remote = current_app.config["ENABLE_REMOTE_IMPORTS"] and (
        current_app.config["REFRESH_REMOTE_DATA"]
        or not heritage.summary_text
        or not heritage.flag_image_url
    )
    if should_refresh_remote:
        country_payload = clients["countries"].fetch_country(config["country_name"])
        wiki_payload = clients["wiki"].fetch_summary(config["wikipedia_title"])

    heritage.slug = ensure_unique_slug(Heritage, slugify(config["name"]), heritage.id)
    heritage.country_name = config["country_name"]
    heritage.region = (
        (country_payload or {}).get("region")
        or config["region"]
    )
    heritage.migration_period = config["migration_period"]
    heritage.primary_religion = config["primary_religion"]
    heritage.flag_image_url = (
        (((country_payload or {}).get("flags") or {}).get("png"))
        or heritage.flag_image_url
    )
    heritage.map_embed_url = f"https://www.google.com/maps?q={config['country_name']}&output=embed"
    heritage.summary_text = (wiki_payload or {}).get("extract") or config["summary_text"]
    heritage.history_text = config["history_text"]
    heritage.wikipedia_title = config["wikipedia_title"]
    heritage.wikipedia_url = (
        (((wiki_payload or {}).get("content_urls") or {}).get("desktop") or {}).get("page")
        or f"https://en.wikipedia.org/wiki/{config['wikipedia_title'].replace(' ', '_')}"
    )
    heritage.gallery_images = heritage.gallery_images or []
    return heritage


def upsert_dishes(config_key: str, config: dict, heritage: Heritage, clients: dict) -> list[Dish]:
    existing_dishes = Dish.query.join(Dish.heritages).filter(Heritage.id == heritage.id).all()
    if existing_dishes and not current_app.config["REFRESH_REMOTE_DATA"]:
        for dish in existing_dishes:
            if not dish.allergy_concerns:
                dish.allergy_concerns = infer_allergy_concerns(
                    dish.ingredients or [],
                    context_texts=[dish.name, dish.short_description, dish.story_text],
                )
        return existing_dishes

    dishes = []
    remote_meals = []
    if current_app.config["ENABLE_REMOTE_IMPORTS"] and config.get("dish_area"):
        remote_meals = clients["mealdb"].fetch_area_meals(
            config["dish_area"],
            limit=current_app.config["MEALDB_AREA_LIMIT"],
        )

    if remote_meals:
        for meal in remote_meals:
            meal_detail = clients["mealdb"].lookup_meal(meal["idMeal"])
            if not meal_detail:
                continue
            dish = Dish.query.filter_by(name=meal_detail["strMeal"], cuisine=config["name"]).first()
            if dish is None:
                dish = Dish(name=meal_detail["strMeal"], cuisine=config["name"])
                db.session.add(dish)

            wiki_payload = {}
            if current_app.config["ENRICH_DISH_WIKIPEDIA"]:
                wiki_payload = clients["wiki"].fetch_summary(meal_detail["strMeal"]) or {}
            dish.slug = ensure_unique_slug(Dish, slugify(f"{meal_detail['strMeal']}-{config['name']}"), dish.id)
            dish.ingredients = _mealdb_ingredients(meal_detail)
            dish.dish_type = meal_detail.get("strCategory") or "Main"
            dish.significance = f"Representative {config['name']} dish"
            dish.short_description = wiki_payload.get("extract") or (
                f"{meal_detail['strMeal']} is a representative dish from {config['name']} cuisine."
            )
            dish.story_text = f"This dish was imported from TheMealDB for the {config['name']} heritage set."
            dish.allergy_concerns = infer_allergy_concerns(dish.ingredients)
            dish.image_urls = [meal_detail.get("strMealThumb")] if meal_detail.get("strMealThumb") else []
            dish.video_url = meal_detail.get("strYoutube")
            dish.recipe_url = meal_detail.get("strSource")
            dish.wikipedia_title = meal_detail["strMeal"]
            dish.wikipedia_url = (
                ((wiki_payload.get("content_urls") or {}).get("desktop") or {}).get("page")
                or f"https://en.wikipedia.org/wiki/{meal_detail['strMeal'].replace(' ', '_')}"
            )
            merge_relationship_items(dish.heritages, [heritage])
            dishes.append(dish)

    if dishes:
        return dishes

    for fallback in config["fallback_dishes"]:
        dish = Dish.query.filter_by(name=fallback["name"], cuisine=config["name"]).first()
        if dish is None:
            dish = Dish(name=fallback["name"], cuisine=config["name"])
            db.session.add(dish)

        dish.slug = ensure_unique_slug(Dish, slugify(f"{fallback['name']}-{config['name']}"), dish.id)
        dish.ingredients = dish.ingredients or []
        dish.dish_type = fallback["dish_type"]
        dish.significance = fallback["significance"]
        dish.short_description = fallback["short_description"]
        dish.story_text = fallback["story_text"]
        dish.allergy_concerns = infer_allergy_concerns(
            dish.ingredients,
            context_texts=[fallback["name"], fallback["short_description"], fallback["story_text"]],
        )
        dish.image_urls = fallback.get("image_urls", [])
        dish.video_url = fallback.get("video_url")
        dish.recipe_url = fallback.get("recipe_url")
        dish.wikipedia_title = fallback["wikipedia_title"]
        dish.wikipedia_url = f"https://en.wikipedia.org/wiki/{fallback['wikipedia_title'].replace(' ', '_')}"
        merge_relationship_items(dish.heritages, [heritage])
        dishes.append(dish)

    return dishes


def upsert_restaurants(config_key: str, config: dict, heritage: Heritage, dishes: list[Dish], clients: dict):
    existing_restaurants = (
        Restaurant.query.join(Restaurant.heritages).filter(Heritage.id == heritage.id).all()
    )
    if existing_restaurants and not current_app.config["REFRESH_REMOTE_DATA"]:
        for restaurant in existing_restaurants:
            merge_relationship_items(restaurant.dishes, dishes[:3])
        return existing_restaurants

    restaurants = []
    seen_business_ids = set()

    if current_app.config["ENABLE_REMOTE_IMPORTS"]:
        for metro in TEXAS_METROS:
            businesses = clients["yelp"].search_restaurants(
                config["name"],
                metro,
                limit=current_app.config["YELP_SEARCH_LIMIT"],
            )
            for business in businesses:
                business_id = business.get("id")
                if business_id in seen_business_ids:
                    continue
                seen_business_ids.add(business_id)

                restaurant = Restaurant.query.filter_by(yelp_business_id=business_id).first()
                if restaurant is None:
                    restaurant = Restaurant(yelp_business_id=business_id)
                    db.session.add(restaurant)

                name = business["name"]
                restaurant.slug = ensure_unique_slug(
                    Restaurant,
                    slugify(f"{name}-{business['location']['city']}"),
                    restaurant.id,
                )
                restaurant.name = name
                restaurant.city = business["location"]["city"]
                restaurant.state = business["location"].get("state", "TX")
                restaurant.cuisine_label = config["name"]
                restaurant.heritage_summary = f"{config['name']} dining in {restaurant.city}"
                restaurant.rating = business.get("rating")
                restaurant.price_level = business.get("price")
                restaurant.address = ", ".join(business["location"].get("display_address", []))
                restaurant.phone = business.get("display_phone")
                restaurant.website_url = business.get("url")
                restaurant.image_url = business.get("image_url")
                restaurant.menu_image_url = None
                restaurant.short_description = f"{name} is a {config['name']} restaurant surfaced from Yelp for the Texas metro dataset."
                restaurant.about_text = f"{name} was imported through the Yelp Places API for {restaurant.city}, Texas."
                restaurant.signature_experience_text = f"Representative categories: {', '.join(category['title'] for category in business.get('categories', [])) or config['name']}."
                restaurant.why_go_text = f"Explore {config['name']} community dining in {restaurant.city}."
                restaurant.latitude = (business.get("coordinates") or {}).get("latitude")
                restaurant.longitude = (business.get("coordinates") or {}).get("longitude")
                merge_relationship_items(restaurant.heritages, [heritage])
                merge_relationship_items(restaurant.dishes, dishes[:3])
                restaurants.append(restaurant)

    if restaurants:
        return restaurants

    suffix_cycle = cycle(range(5))
    for metro in TEXAS_METROS:
        ordinal = next(suffix_cycle)
        fallback = generate_restaurant_copy(config["name"], metro, ordinal)
        restaurant = Restaurant.query.filter_by(name=fallback["name"], city=metro).first()
        if restaurant is None:
            restaurant = Restaurant(name=fallback["name"], city=metro)
            db.session.add(restaurant)

        restaurant.slug = ensure_unique_slug(
            Restaurant,
            slugify(f"{fallback['name']}-{metro}"),
            restaurant.id,
        )
        restaurant.state = fallback["state"]
        restaurant.cuisine_label = fallback["cuisine_label"]
        restaurant.year_founded = None
        restaurant.heritage_summary = fallback["heritage_summary"]
        restaurant.rating = fallback["rating"]
        restaurant.price_level = fallback["price_level"]
        restaurant.address = fallback["address"]
        restaurant.phone = fallback["phone"]
        restaurant.website_url = fallback["website_url"]
        restaurant.image_url = fallback["image_url"]
        restaurant.menu_image_url = fallback["menu_image_url"]
        restaurant.short_description = fallback["short_description"]
        restaurant.about_text = fallback["about_text"]
        restaurant.signature_experience_text = fallback["signature_experience_text"]
        restaurant.why_go_text = fallback["why_go_text"]
        restaurant.latitude = fallback["latitude"]
        restaurant.longitude = fallback["longitude"]
        merge_relationship_items(restaurant.heritages, [heritage])
        merge_relationship_items(restaurant.dishes, dishes[:3])
        restaurants.append(restaurant)

    return restaurants


def seed_database(force_reset: bool = False) -> dict:
    if force_reset:
        db.drop_all()
        db.create_all()

    clients = build_clients()
    created = {"heritages": 0, "dishes": 0, "restaurants": 0}

    for config_key, config in CULTURE_CONFIG.items():
        heritage = upsert_heritage(config_key, config, clients)
        dishes = upsert_dishes(config_key, config, heritage, clients)
        restaurants = upsert_restaurants(config_key, config, heritage, dishes, clients)
        merge_relationship_items(heritage.dishes, dishes)
        merge_relationship_items(heritage.restaurants, restaurants)

    db.session.commit()
    created["heritages"] = Heritage.query.count()
    created["dishes"] = Dish.query.count()
    created["restaurants"] = Restaurant.query.count()
    return created
