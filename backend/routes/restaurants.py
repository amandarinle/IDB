from flask import Blueprint, current_app, jsonify, request

from extensions import db
from models import Restaurant
from querying import FilterSpec, ListQueryConfig, SearchField, SortSpec, build_list_payload
from serializers import serialize_restaurant_detail, serialize_restaurant_summary

restaurants_bp = Blueprint("restaurants", __name__, url_prefix="/api/restaurants")


RESTAURANT_LIST_QUERY = ListQueryConfig(
    default_sort_by="name",
    filters=(
        FilterSpec(("cuisine", "cuisine_label"), lambda restaurant: restaurant.cuisine_label),
        FilterSpec(("city",), lambda restaurant: restaurant.city),
    ),
    sort_aliases={
        "name": "name",
        "cuisine": "cuisine",
        "cuisine_label": "cuisine",
        "city": "city",
        "year": "year",
        "year_founded": "year",
        "heritage": "heritage",
        "heritage_summary": "heritage",
    },
    sort_specs={
        "name": SortSpec(lambda restaurant: restaurant.name),
        "cuisine": SortSpec(lambda restaurant: restaurant.cuisine_label),
        "city": SortSpec(lambda restaurant: restaurant.city),
        "year": SortSpec(lambda restaurant: restaurant.year_founded, value_type="number"),
        "heritage": SortSpec(lambda restaurant: restaurant.heritage_summary),
    },
    search_fields=(
        SearchField("name", lambda restaurant: restaurant.name, weight=10),
        SearchField("city", lambda restaurant: restaurant.city, weight=6),
        SearchField("cuisine_label", lambda restaurant: restaurant.cuisine_label, weight=7),
        SearchField("heritage_summary", lambda restaurant: restaurant.heritage_summary, weight=5),
        SearchField("short_description", lambda restaurant: restaurant.short_description, weight=4),
        SearchField("about_text", lambda restaurant: restaurant.about_text, weight=2),
    ),
)


@restaurants_bp.get("")
@restaurants_bp.get("/")
def get_restaurants():
    items = Restaurant.query.all()
    return jsonify(
        build_list_payload(
            items,
            request.args,
            RESTAURANT_LIST_QUERY,
            serialize_restaurant_summary,
            current_app.config["API_PAGE_SIZE_DEFAULT"],
            current_app.config["API_PAGE_SIZE_MAX"],
        )
    )


@restaurants_bp.get("/<int:restaurant_id>")
def get_restaurant(restaurant_id: int):
    restaurant = db.session.get(Restaurant, restaurant_id)
    if restaurant is None:
        return jsonify({"error": "not found"}), 404
    return jsonify(serialize_restaurant_detail(restaurant))


@restaurants_bp.get("/slug/<slug>")
def get_restaurant_by_slug(slug: str):
    restaurant = Restaurant.query.filter_by(slug=slug).first()
    if restaurant is None:
        return jsonify({"error": "not found"}), 404
    return jsonify(serialize_restaurant_detail(restaurant))
