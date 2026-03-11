from extensions import db
from models.association_tables import dish_heritages, restaurant_heritages


class Heritage(db.Model):
    __tablename__ = "heritages"

    id = db.Column(db.Integer, primary_key=True)
    slug = db.Column(db.String(255), nullable=False, unique=True, index=True)
    name = db.Column(db.String(120), nullable=False, unique=True, index=True)
    country_name = db.Column(db.String(120), nullable=False)
    region = db.Column(db.String(120), nullable=False)
    migration_period = db.Column(db.String(255), nullable=True)
    primary_religion = db.Column(db.String(120), nullable=True)
    flag_image_url = db.Column(db.Text, nullable=True)
    map_embed_url = db.Column(db.Text, nullable=True)
    summary_text = db.Column(db.Text, nullable=True)
    history_text = db.Column(db.Text, nullable=True)
    wikipedia_title = db.Column(db.String(255), nullable=True)
    wikipedia_url = db.Column(db.Text, nullable=True)
    gallery_images = db.Column(db.JSON, nullable=False, default=list)

    restaurants = db.relationship(
        "Restaurant",
        secondary=restaurant_heritages,
        back_populates="heritages",
        lazy="selectin",
    )
    dishes = db.relationship(
        "Dish",
        secondary=dish_heritages,
        back_populates="heritages",
        lazy="selectin",
    )

    def __repr__(self) -> str:
        return f"<Heritage {self.name}>"
