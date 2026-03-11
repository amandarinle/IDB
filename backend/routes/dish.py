from flask import Blueprint, current_app, jsonify, request

from extensions import db
from models import Dish
from serializers import serialize_dish_detail, serialize_dish_summary
from utils import clamp_per_page, paginated_payload, parse_page

dish_bp = Blueprint("dishes", __name__, url_prefix="/api/dishes")


@dish_bp.get("")
@dish_bp.get("/")
def get_dishes():
    page = parse_page(request.args.get("page"))
    per_page = clamp_per_page(
        request.args.get("per_page"),
        current_app.config["API_PAGE_SIZE_DEFAULT"],
        current_app.config["API_PAGE_SIZE_MAX"],
    )

    query = Dish.query.order_by(Dish.name.asc())
    pagination = query.paginate(page=page, per_page=per_page, error_out=False)

    return jsonify(
        paginated_payload(
            [serialize_dish_summary(item) for item in pagination.items],
            page,
            per_page,
            pagination.total,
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
