from extensions import db
from models import Heritage, Restaurant


def _non_empty_strings(items, field_name):
    return [item[field_name] for item in items if item.get(field_name)]


def _assert_casefold_sorted(values, reverse=False):
    assert values == sorted(values, key=str.casefold, reverse=reverse)


def test_restaurants_support_cuisine_and_city_filters(client):
    response = client.get("/api/restaurants?cuisine=Mexican&city=Austin")

    assert response.status_code == 200
    payload = response.get_json()
    assert payload["total_items"] == 1
    assert payload["items"][0]["name"] == "Austin Mexican House"
    assert payload["items"][0]["cuisine_label"] == "Mexican"
    assert payload["items"][0]["city"] == "Austin"


def test_restaurants_support_all_string_sort_controls(client):
    response = client.get("/api/restaurants?sort_by=heritage&sort_order=asc&per_page=50")

    assert response.status_code == 200
    payload = response.get_json()
    heritage_summaries = _non_empty_strings(payload["items"], "heritage_summary")
    _assert_casefold_sorted(heritage_summaries)

    response = client.get("/api/restaurants?sort_by=cuisine&sort_order=desc&per_page=50")
    payload = response.get_json()
    cuisines = _non_empty_strings(payload["items"], "cuisine_label")
    _assert_casefold_sorted(cuisines, reverse=True)

    response = client.get("/api/restaurants?sort_by=city&sort_order=asc&per_page=50")
    payload = response.get_json()
    cities = _non_empty_strings(payload["items"], "city")
    _assert_casefold_sorted(cities)


def test_restaurants_year_sort_places_known_years_first_and_missing_last(client, app):
    with app.app_context():
        restaurants = Restaurant.query.order_by(Restaurant.id.asc()).limit(3).all()
        restaurants[0].year_founded = 1995
        restaurants[1].year_founded = 1982
        restaurants[2].year_founded = 2010
        db.session.commit()

    response = client.get("/api/restaurants?sort_by=year&sort_order=asc&per_page=50")

    assert response.status_code == 200
    payload = response.get_json()
    known_years = [item["year_founded"] for item in payload["items"] if item["year_founded"] is not None][:3]
    assert known_years == [1982, 1995, 2010]
    assert payload["items"][-1]["year_founded"] is None


def test_restaurants_search_handles_many_terms_and_returns_highlight_metadata(client):
    response = client.get("/api/restaurants?search=austin mexican")

    assert response.status_code == 200
    payload = response.get_json()
    assert payload["total_items"] == 1

    result = payload["items"][0]
    assert result["name"] == "Austin Mexican House"
    assert result["search_meta"]["matched_terms"] == ["austin", "mexican"]
    assert "name" in result["search_meta"]["highlights"]
    assert any(segment["match"] for segment in result["search_meta"]["highlights"]["name"])
    assert "".join(segment["text"] for segment in result["search_meta"]["highlights"]["name"]) == result["name"]


def test_restaurants_invalid_sort_falls_back_to_name_ascending(client):
    response = client.get("/api/restaurants?sort_by=not-a-field&sort_order=desc&per_page=50")

    assert response.status_code == 200
    payload = response.get_json()
    names = _non_empty_strings(payload["items"], "name")
    _assert_casefold_sorted(names)


def test_heritages_support_region_and_religion_filters(client):
    response = client.get("/api/heritages?region=East%20Asia&religion=Shinto%20and%20Buddhism")

    assert response.status_code == 200
    payload = response.get_json()
    assert payload["total_items"] == 1
    assert payload["items"][0]["name"] == "Japanese"
    assert payload["items"][0]["region"] == "East Asia"
    assert payload["items"][0]["primary_religion"] == "Shinto and Buddhism"


def test_heritages_support_string_sort_controls(client):
    response = client.get("/api/heritages?sort_by=migration&sort_order=asc&per_page=20")

    assert response.status_code == 200
    payload = response.get_json()
    migration_periods = _non_empty_strings(payload["items"], "migration_period")
    _assert_casefold_sorted(migration_periods)

    response = client.get("/api/heritages?sort_by=religion&sort_order=desc&per_page=20")
    payload = response.get_json()
    religions = _non_empty_strings(payload["items"], "primary_religion")
    _assert_casefold_sorted(religions, reverse=True)


def test_heritages_restaurant_count_sort_uses_live_relationship_counts(client, app):
    with app.app_context():
        heritage = Heritage.query.filter_by(name="Japanese").first()
        heritage.restaurants.pop()
        db.session.commit()

    response = client.get("/api/heritages?sort_by=restaurants&sort_order=asc&per_page=20")

    assert response.status_code == 200
    payload = response.get_json()
    assert payload["items"][0]["name"] == "Japanese"
    assert payload["items"][0]["num_restaurants"] == 4


def test_heritages_search_matches_across_country_and_religion_fields(client):
    response = client.get("/api/heritages?search=ethiopia orthodox")

    assert response.status_code == 200
    payload = response.get_json()
    assert payload["total_items"] == 1

    result = payload["items"][0]
    assert result["name"] == "Ethiopian"
    assert "country_name" in result["search_meta"]["highlights"]
    assert "primary_religion" in result["search_meta"]["highlights"]


def test_dishes_support_cuisine_and_type_filters(client):
    response = client.get("/api/dishes?cuisine=Mexican&type=Soup")

    assert response.status_code == 200
    payload = response.get_json()
    assert payload["total_items"] == 1
    assert payload["items"][0]["name"] == "Pozole"
    assert payload["items"][0]["cuisine"] == "Mexican"
    assert payload["items"][0]["dish_type"] == "Soup"


def test_dishes_support_all_sort_controls(client):
    response = client.get("/api/dishes?sort_by=name&sort_order=asc&per_page=50")

    assert response.status_code == 200
    payload = response.get_json()
    names = _non_empty_strings(payload["items"], "name")
    _assert_casefold_sorted(names)

    response = client.get("/api/dishes?sort_by=cuisine&sort_order=desc&per_page=50")
    payload = response.get_json()
    cuisines = _non_empty_strings(payload["items"], "cuisine")
    _assert_casefold_sorted(cuisines, reverse=True)

    response = client.get("/api/dishes?sort_by=type&sort_order=asc&per_page=50")
    payload = response.get_json()
    dish_types = _non_empty_strings(payload["items"], "dish_type")
    _assert_casefold_sorted(dish_types)

    response = client.get("/api/dishes?sort_by=significance&sort_order=asc&per_page=50")
    payload = response.get_json()
    significances = _non_empty_strings(payload["items"], "significance")
    _assert_casefold_sorted(significances)


def test_dishes_search_supports_quoted_terms_and_highlights_matches(client):
    response = client.get('/api/dishes?search="sour soup" filipino')

    assert response.status_code == 200
    payload = response.get_json()
    assert payload["total_items"] == 1

    result = payload["items"][0]
    assert result["name"] == "Sinigang"
    assert result["search_meta"]["matched_terms"] == ["sour soup", "filipino"]
    assert "short_description" in result["search_meta"]["highlights"]
    assert any(segment["match"] for segment in result["search_meta"]["highlights"]["short_description"])
