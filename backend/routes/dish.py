from flask import Blueprint, current_app, jsonify, request

from extensions import db
from models import Dish
from querying import FilterSpec, ListQueryConfig, SearchField, SortSpec, build_list_payload
from serializers import serialize_dish_detail, serialize_dish_summary

dish_bp = Blueprint("dishes", __name__, url_prefix="/api/dishes")


DISH_LIST_QUERY = ListQueryConfig(
    default_sort_by="name",
    filters=(
        FilterSpec(("cuisine",), lambda dish: dish.cuisine),
        FilterSpec(("type", "dish_type"), lambda dish: dish.dish_type),
        FilterSpec(("ingredient", "ingredients"), lambda dish: dish.ingredients),
    ),
    sort_aliases={
        "name": "name",
        "cuisine": "cuisine",
        "type": "type",
        "dish_type": "type",
        "significance": "significance",
    },
    sort_specs={
        "name": SortSpec(lambda dish: dish.name),
        "cuisine": SortSpec(lambda dish: dish.cuisine),
        "type": SortSpec(lambda dish: dish.dish_type),
        "significance": SortSpec(lambda dish: dish.significance),
    },
    search_fields=(
        SearchField("name", lambda dish: dish.name, weight=10),
        SearchField("cuisine", lambda dish: dish.cuisine, weight=7),
        SearchField("dish_type", lambda dish: dish.dish_type, weight=6),
        SearchField("significance", lambda dish: dish.significance, weight=5),
        SearchField("short_description", lambda dish: dish.short_description, weight=4),
        SearchField("ingredients", lambda dish: dish.ingredients, weight=4),
        SearchField("story_text", lambda dish: dish.story_text, weight=2),
    ),
)


@dish_bp.get("")
@dish_bp.get("/")
def get_dishes():
    return jsonify(
        build_list_payload(
            Dish.query.all(),
            request.args,
            DISH_LIST_QUERY,
            serialize_dish_summary,
            current_app.config["API_PAGE_SIZE_DEFAULT"],
            current_app.config["API_PAGE_SIZE_MAX"],
        )
    )


@dish_bp.get("/<int:dish_id>")
def get_dish(dish_id: int):
    dish = db.session.get(Dish, dish_id)
    if dish is None:
        return jsonify({"error": "not found"}), 404
    return jsonify(serialize_dish_detail(dish))


@dish_bp.get("/slug/<slug>")
def get_dish_by_slug(slug: str):
    dish = Dish.query.filter_by(slug=slug).first()
    if dish is None:
        return jsonify({"error": "not found"}), 404
    return jsonify(serialize_dish_detail(dish))
