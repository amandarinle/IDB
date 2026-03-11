# routes/heritage.py
from flask import Blueprint, jsonify

heritage_bp = Blueprint("heritage", __name__)

dummy_cultures = [
    {"id": 1, "name": "Mexican", "region": "Mexico", "religion": "Catholicism", "migration_year": 1900, "num_restaurants": 100},
    {"id": 2, "name": "Ethiopian", "region": "Ethiopia", "religion": "Orthodox Christianity", "migration_year": 1980, "num_restaurants": 50},
    {"id": 3, "name": "Vietnamese", "region": "Vietnam", "religion": "Buddhism", "migration_year": 1975, "num_restaurants": 25}
]

@heritage_bp.route("/api/heritages", methods=["GET"])
def get_cultures():
    return jsonify(dummy_cultures)

@heritage_bp.route("/api/heritages/<int:id>", methods=["GET"])
def get_culture(id):
    for c in dummy_cultures:
        if c["id"] == id:
            return jsonify(c)
    return jsonify({"error": "not found"}), 404