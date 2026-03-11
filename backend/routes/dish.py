# routes/dish.py
from flask import Blueprint, jsonify

dish_bp = Blueprint("dish", __name__)

dummy_dishes = [
    {"id": 1, "name": "Tacos", "cuisine_type": "Mexican", "ingredients": "Beef, lettuce, cheese", "type": "Main Course", "cultural_notes": "Popular in Texas"},
    {"id": 2, "name": "Injera", "cuisine_type": "Ethiopian", "ingredients": "Teff flour", "type": "Bread", "cultural_notes": "Staple food in Ethiopia"},
    {"id": 3, "name": "Pho", "cuisine_type": "Vietnamese", "ingredients": "Rice noodles, beef broth", "type": "Soup", "cultural_notes": "National dish of Vietnam"}
]

@dish_bp.route("/api/dishes", methods=["GET"])
def get_dishes():
    return jsonify(dummy_dishes)

@dish_bp.route("/api/dishes/<int:id>", methods=["GET"])
def get_dish(id):
    for d in dummy_dishes:
        if d["id"] == id:
            return jsonify(d)
    return jsonify({"error": "not found"}), 404