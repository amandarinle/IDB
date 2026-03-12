from extensions import db
from models.association_tables import dish_heritages, restaurant_dishes


class Dish(db.Model):
    __tablename__ = "dishes"

    id = db.Column(db.Integer, primary_key=True)
    slug = db.Column(db.String(255), nullable=False, unique=True, index=True)
    name = db.Column(db.String(255), nullable=False, index=True)
    cuisine = db.Column(db.String(120), nullable=False, index=True)
    ingredients = db.Column(db.JSON, nullable=False, default=list)
    dish_type = db.Column(db.String(120), nullable=True)
    significance = db.Column(db.Text, nullable=True)
    short_description = db.Column(db.Text, nullable=True)
    story_text = db.Column(db.Text, nullable=True)
    allergy_concerns = db.Column(db.Text, nullable=True)
    image_urls = db.Column(db.JSON, nullable=False, default=list)
    video_url = db.Column(db.Text, nullable=True)
    recipe_url = db.Column(db.Text, nullable=True)
    wikipedia_title = db.Column(db.String(255), nullable=True)
    wikipedia_url = db.Column(db.Text, nullable=True)

    heritages = db.relationship(
        "Heritage",
        secondary=dish_heritages,
        back_populates="dishes",
        lazy="selectin",
    )
    restaurants = db.relationship(
        "Restaurant",
        secondary=restaurant_dishes,
        back_populates="dishes",
        lazy="selectin",
    )

    __table_args__ = (
        db.UniqueConstraint("name", "cuisine", name="uq_dish_name_cuisine"),
    )

    def __repr__(self) -> str:
        return f"<Dish {self.name}>"
