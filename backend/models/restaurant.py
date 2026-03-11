from extensions import db
from models.association_tables import restaurant_dishes, restaurant_heritages


class Restaurant(db.Model):
    __tablename__ = "restaurants"

    id = db.Column(db.Integer, primary_key=True)
    slug = db.Column(db.String(255), nullable=False, unique=True, index=True)
    name = db.Column(db.String(255), nullable=False, index=True)
    city = db.Column(db.String(120), nullable=False, index=True)
    state = db.Column(db.String(16), nullable=False, default="TX")
    cuisine_label = db.Column(db.String(120), nullable=False, index=True)
    year_founded = db.Column(db.Integer, nullable=True)
    heritage_summary = db.Column(db.Text, nullable=True)
    rating = db.Column(db.Float, nullable=True)
    price_level = db.Column(db.String(16), nullable=True)
    address = db.Column(db.String(255), nullable=True)
    phone = db.Column(db.String(64), nullable=True)
    website_url = db.Column(db.Text, nullable=True)
    image_url = db.Column(db.Text, nullable=True)
    menu_image_url = db.Column(db.Text, nullable=True)
    short_description = db.Column(db.Text, nullable=True)
    about_text = db.Column(db.Text, nullable=True)
    signature_experience_text = db.Column(db.Text, nullable=True)
    why_go_text = db.Column(db.Text, nullable=True)
    yelp_business_id = db.Column(db.String(255), nullable=True, unique=True, index=True)
    latitude = db.Column(db.Float, nullable=True)
    longitude = db.Column(db.Float, nullable=True)

    heritages = db.relationship(
        "Heritage",
        secondary=restaurant_heritages,
        back_populates="restaurants",
        lazy="selectin",
    )
    dishes = db.relationship(
        "Dish",
        secondary=restaurant_dishes,
        back_populates="restaurants",
        lazy="selectin",
    )

    def __repr__(self) -> str:
        return f"<Restaurant {self.name}>"
