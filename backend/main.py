from flask import Flask, jsonify
from flask_cors import CORS

# import blueprints
from routes.dish import dish_bp
from routes.heritage import heritage_bp
from routes.restaurants import restaurants_bp

app = Flask(__name__)
CORS(app)

# register blueprints
app.register_blueprint(dish_bp)
app.register_blueprint(heritage_bp)
app.register_blueprint(restaurants_bp)

# basic test route
@app.route("/test", methods=["GET"])
def test():
    return jsonify({"status": "backend working"})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)