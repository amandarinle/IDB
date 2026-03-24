def test_restaurants_support_cuisine_and_city_filters(client):
    response = client.get("/api/restaurants?cuisine=Mexican&city=Austin")

    assert response.status_code == 200
    payload = response.get_json()
    assert payload["total_items"] == 1
    assert payload["items"][0]["name"] == "Austin Mexican House"
    assert payload["items"][0]["cuisine_label"] == "Mexican"
    assert payload["items"][0]["city"] == "Austin"
