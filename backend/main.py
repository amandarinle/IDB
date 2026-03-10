from flask import Flask, jsonify
from flask_cors import CORS

from config import Config
from extensions import db
from models import Dish, Heritage, Restaurant
from routes import dish_bp, heritage_bp, restaurants_bp
from services.importer import seed_database


def create_app(test_config=None):
    app = Flask(__name__)
    app.config.from_object(Config)
    if test_config:
        app.config.update(test_config)

    cors_origins = app.config.get("CORS_ORIGINS", "*")
    CORS(app, resources={r"/api/*": {"origins": cors_origins}, r"/test": {"origins": cors_origins}})

    db.init_app(app)
    app.register_blueprint(restaurants_bp)
    app.register_blueprint(heritage_bp)
    app.register_blueprint(dish_bp)

    @app.route("/test", methods=["GET"])
    def test():
        return jsonify(
            {
                "status": "backend working",
                "restaurants": Restaurant.query.count(),
                "heritages": Heritage.query.count(),
                "dishes": Dish.query.count(),
            }
        )

    @app.cli.command("seed-data")
    def seed_data_command():
        stats = bootstrap_database(force_seed=True)
        print(f"Seeded database: {stats}")

    def bootstrap_database(force_seed=False):
        with app.app_context():
            db.create_all()
            should_seed = force_seed or (
                app.config.get("AUTO_SEED", True)
                and Restaurant.query.count() == 0
                and Heritage.query.count() == 0
                and Dish.query.count() == 0
            )
            if should_seed:
                return seed_database(force_reset=False)
            return {
                "restaurants": Restaurant.query.count(),
                "heritages": Heritage.query.count(),
                "dishes": Dish.query.count(),
            }

    app.bootstrap_database = bootstrap_database

    with app.app_context():
        bootstrap_database()

    return app

if __name__ == "__main__":
    app = create_app()
    app.run(host="0.0.0.0", port=5000)
