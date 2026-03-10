from models import Dish, Heritage, Restaurant
from services.culture_config import CULTURE_CONFIG, TEXAS_METROS
from services.importer import generate_restaurant_copy, normalize_cuisine_key


def test_normalize_cuisine_key_preserves_expected_shape():
    assert normalize_cuisine_key("Vietnamese") == "vietnamese"
    assert normalize_cuisine_key("South Korean") == "south_korean"


def test_generate_restaurant_copy_uses_city_and_cuisine():
    payload = generate_restaurant_copy("Japanese", "Austin", 2)

    assert payload["name"].startswith("Austin Japanese")
    assert payload["city"] == "Austin"
    assert payload["state"] == "TX"


def test_culture_config_contains_expected_cuisine_targets():
    expected = {
        "mexican",
        "japanese",
        "vietnamese",
        "korean",
        "ethiopian",
        "jamaican",
        "filipino",
        "peruvian",
        "lebanese",
        "salvadoran",
    }
    assert expected.issubset(CULTURE_CONFIG.keys())


def test_each_culture_has_fallback_dishes():
    assert all(len(config["fallback_dishes"]) >= 2 for config in CULTURE_CONFIG.values())


def test_seeded_database_covers_all_cultures_and_metros(app):
    with app.app_context():
        restaurant_count = Restaurant.query.count()
        heritage_count = Heritage.query.count()
        dish_count = Dish.query.count()

    assert heritage_count == len(CULTURE_CONFIG)
    assert restaurant_count >= len(CULTURE_CONFIG) * len(TEXAS_METROS)
    assert dish_count >= len(CULTURE_CONFIG) * 2


def test_seeded_restaurants_have_relationships(app):
    with app.app_context():
        restaurant = Restaurant.query.order_by(Restaurant.id.asc()).first()

    assert restaurant is not None
    assert restaurant.heritages
    assert restaurant.dishes
