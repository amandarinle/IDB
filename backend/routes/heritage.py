from flask import Blueprint, current_app, jsonify, request

from extensions import db
from models import Heritage
from querying import FilterSpec, ListQueryConfig, SearchField, SortSpec, build_list_payload
from serializers import serialize_heritage_detail, serialize_heritage_summary

heritage_bp = Blueprint("heritages", __name__, url_prefix="/api/heritages")


HERITAGE_LIST_QUERY = ListQueryConfig(
    default_sort_by="name",
    filters=(
        FilterSpec(("region",), lambda heritage: heritage.region),
        FilterSpec(("religion", "primary_religion"), lambda heritage: heritage.primary_religion),
    ),
    sort_aliases={
        "name": "name",
        "region": "region",
        "migration": "migration",
        "migration_period": "migration",
        "religion": "religion",
        "primary_religion": "religion",
        "restaurants": "restaurants",
        "num_restaurants": "restaurants",
    },
    sort_specs={
        "name": SortSpec(lambda heritage: heritage.name),
        "region": SortSpec(lambda heritage: heritage.region),
        "migration": SortSpec(lambda heritage: heritage.migration_period),
        "religion": SortSpec(lambda heritage: heritage.primary_religion),
        "restaurants": SortSpec(lambda heritage: len(heritage.restaurants), value_type="number"),
    },
    search_fields=(
        SearchField("name", lambda heritage: heritage.name, weight=10),
        SearchField("country_name", lambda heritage: heritage.country_name, weight=7),
        SearchField("region", lambda heritage: heritage.region, weight=6),
        SearchField("primary_religion", lambda heritage: heritage.primary_religion, weight=5),
        SearchField("summary_text", lambda heritage: heritage.summary_text, weight=4),
        SearchField("history_text", lambda heritage: heritage.history_text, weight=3),
    ),
)


@heritage_bp.get("")
@heritage_bp.get("/")
def get_cultures():
    return jsonify(
        build_list_payload(
            Heritage.query.all(),
            request.args,
            HERITAGE_LIST_QUERY,
            serialize_heritage_summary,
            current_app.config["API_PAGE_SIZE_DEFAULT"],
            current_app.config["API_PAGE_SIZE_MAX"],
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
