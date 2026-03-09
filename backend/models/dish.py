# models/restaurants.py
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship
# from .database import Base  # Don't use until DB is ready

class Dish:
    id = Column(Integer, primary_key=True)
    name = Column(String)
    cuisine_type = Column(String)
    ingredients = Column(String)
    type = Column(String)
    cultural_notes = Column(String)
    
    # relationships (placeholders)
    restaurants = []
    heritage = []