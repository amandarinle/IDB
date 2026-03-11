# routes/restaurants.py
from flask import Blueprint, jsonify

restaurants_bp = Blueprint("restaurants", __name__)

dummy_restaurants = [
    {"id": 1, "name": "Quan Ba Ky", "cuisine_type": "Vietnamese", "city": "Houston"},
    {"id": 2, "name": "Yenat Guada Ethiopian Cuisine", "cuisine_type": "Ethiopian", "city": "Dallas"},
    {"id": 3, "name": "Eldorado Cafe", "cuisine_type": "Mexican, Tex-Mex", "city": "Austin"}
]

@restaurants_bp.route("/api/restaurants", methods=["GET"])
def get_restaurants():
    return jsonify(dummy_restaurants)

@restaurants_bp.route("/api/restaurants/<int:id>", methods=["GET"])
def get_restaurant(id):
    for r in dummy_restaurants:
        if r["id"] == id:
            return jsonify(r)
    return jsonify({"error": "not found"}), 404