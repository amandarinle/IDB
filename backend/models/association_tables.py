from extensions import db


restaurant_heritages = db.Table(
    "restaurant_heritages",
    db.Column("restaurant_id", db.Integer, db.ForeignKey("restaurants.id"), primary_key=True),
    db.Column("heritage_id", db.Integer, db.ForeignKey("heritages.id"), primary_key=True),
)


dish_heritages = db.Table(
    "dish_heritages",
    db.Column("dish_id", db.Integer, db.ForeignKey("dishes.id"), primary_key=True),
    db.Column("heritage_id", db.Integer, db.ForeignKey("heritages.id"), primary_key=True),
)


restaurant_dishes = db.Table(
    "restaurant_dishes",
    db.Column("restaurant_id", db.Integer, db.ForeignKey("restaurants.id"), primary_key=True),
    db.Column("dish_id", db.Integer, db.ForeignKey("dishes.id"), primary_key=True),
)
