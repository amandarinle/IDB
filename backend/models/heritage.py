# models/restaurants.py
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship
# from .database import Base  # Don't use until DB is ready

class Heritage:
    id = Column(Integer, primary_key=True)
    name = Column(String)
    region = Column(String)
    migration_year = Column(Integer)
    religion = Column(String)
    num_restaurants = Column(Integer)

    # relationships (placeholders)
    dishes = []
    restaurants = []