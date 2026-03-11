from models import Dish, Heritage, Restaurant


def test_test_endpoint_reports_seeded_counts(client):
    response = client.get("/test")

    assert response.status_code == 200
    payload = response.get_json()
    assert payload["status"] == "backend working"
    assert payload["restaurants"] >= 50
    assert payload["heritages"] == 10
    assert payload["dishes"] >= 20


def test_restaurants_endpoint_returns_pagination_payload(client):
    response = client.get("/api/restaurants?page=1&per_page=7")

    assert response.status_code == 200
    payload = response.get_json()
    assert payload["page"] == 1
    assert payload["per_page"] == 7
    assert payload["total_items"] >= 50
    assert payload["total_pages"] >= 2
    assert len(payload["items"]) == 7


def test_restaurants_detail_by_id_includes_related_entities(client, app):
    with app.app_context():
        restaurant = Restaurant.query.order_by(Restaurant.id.asc()).first()

    response = client.get(f"/api/restaurants/{restaurant.id}")
    payload = response.get_json()

    assert response.status_code == 200
    assert payload["id"] == restaurant.id
    assert payload["related_heritages"]
    assert payload["related_dishes"]


def test_restaurants_detail_by_slug_matches_id_endpoint(client, app):
    with app.app_context():
        restaurant = Restaurant.query.order_by(Restaurant.id.asc()).first()

    response = client.get(f"/api/restaurants/slug/{restaurant.slug}")

    assert response.status_code == 200
    assert response.get_json()["slug"] == restaurant.slug


def test_heritages_endpoint_returns_counts_and_summary_fields(client):
    response = client.get("/api/heritages?page=1&per_page=5")

    assert response.status_code == 200
    payload = response.get_json()
    assert payload["total_items"] == 10
    assert all("num_restaurants" in item for item in payload["items"])


def test_heritage_detail_contains_related_restaurants_and_dishes(client, app):
    with app.app_context():
        heritage = Heritage.query.order_by(Heritage.id.asc()).first()

    response = client.get(f"/api/heritages/{heritage.id}")
    payload = response.get_json()

    assert response.status_code == 200
    assert payload["related_restaurants"]
    assert payload["related_dishes"]


def test_dishes_endpoint_honors_page_bounds(client):
    response = client.get("/api/dishes?page=-5&per_page=3")

    assert response.status_code == 200
    payload = response.get_json()
    assert payload["page"] == 1
    assert payload["per_page"] == 3
    assert len(payload["items"]) == 3


def test_dish_detail_by_slug_contains_related_collections(client, app):
    with app.app_context():
        dish = Dish.query.order_by(Dish.id.asc()).first()

    response = client.get(f"/api/dishes/slug/{dish.slug}")
    payload = response.get_json()

    assert response.status_code == 200
    assert payload["related_heritages"]
    assert payload["related_restaurants"]


def test_missing_records_return_404(client):
    assert client.get("/api/restaurants/999999").status_code == 404
    assert client.get("/api/heritages/slug/does-not-exist").status_code == 404
    assert client.get("/api/dishes/999999").status_code == 404
