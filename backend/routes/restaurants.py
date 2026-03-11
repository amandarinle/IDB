from flask import Blueprint, current_app, jsonify, request

from extensions import db
from models import Restaurant
from serializers import serialize_restaurant_detail, serialize_restaurant_summary
from utils import clamp_per_page, paginated_payload, parse_page

restaurants_bp = Blueprint("restaurants", __name__, url_prefix="/api/restaurants")


@restaurants_bp.get("")
@restaurants_bp.get("/")
def get_restaurants():
    page = parse_page(request.args.get("page"))
    per_page = clamp_per_page(
        request.args.get("per_page"),
        current_app.config["API_PAGE_SIZE_DEFAULT"],
        current_app.config["API_PAGE_SIZE_MAX"],
    )

    query = Restaurant.query.order_by(Restaurant.name.asc())
    pagination = query.paginate(page=page, per_page=per_page, error_out=False)

    items = []
    for item in pagination.items:
        try:
            items.append(serialize_restaurant_summary(item))
        except Exception as e:
            print(f"Error serializing restaurant {item.id}: {e}")

    return jsonify(
        paginated_payload(
            items,
            page,
            per_page,
            pagination.total,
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
