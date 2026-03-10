from flask import Blueprint, current_app, jsonify, request

from extensions import db
from models import Heritage
from serializers import serialize_heritage_detail, serialize_heritage_summary
from utils import clamp_per_page, paginated_payload, parse_page

heritage_bp = Blueprint("heritages", __name__, url_prefix="/api/heritages")


@heritage_bp.get("")
@heritage_bp.get("/")
def get_cultures():
    page = parse_page(request.args.get("page"))
    per_page = clamp_per_page(
        request.args.get("per_page"),
        current_app.config["API_PAGE_SIZE_DEFAULT"],
        current_app.config["API_PAGE_SIZE_MAX"],
    )

    query = Heritage.query.order_by(Heritage.name.asc())
    pagination = query.paginate(page=page, per_page=per_page, error_out=False)

    return jsonify(
        paginated_payload(
            [serialize_heritage_summary(item) for item in pagination.items],
            page,
            per_page,
            pagination.total,
        )
    )


@heritage_bp.get("/<int:heritage_id>")
def get_culture(heritage_id: int):
    heritage = db.session.get(Heritage, heritage_id)
    if heritage is None:
        return jsonify({"error": "not found"}), 404
    return jsonify(serialize_heritage_detail(heritage))


@heritage_bp.get("/slug/<slug>")
def get_culture_by_slug(slug: str):
    heritage = Heritage.query.filter_by(slug=slug).first()
    if heritage is None:
        return jsonify({"error": "not found"}), 404
    return jsonify(serialize_heritage_detail(heritage))
