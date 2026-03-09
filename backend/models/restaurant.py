# models/restaurants.py
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship
# from .database import Base  # Don't use until DB is ready

class Restaurant:
    id = Column(Integer, primary_key=True)
    name = Column(String)
    cuisine_type = Column(String)
    city = Column(String)
    year_founded = Column(Integer)
    cultural_notes = Column(String)
    
    # relationships (placeholders)
    dishes = []
    heritage = []