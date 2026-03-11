from .association_tables import dish_heritages, restaurant_dishes, restaurant_heritages
from .dish import Dish
from .heritage import Heritage
from .restaurant import Restaurant

__all__ = [
    "Dish",
    "Heritage",
    "Restaurant",
    "dish_heritages",
    "restaurant_dishes",
    "restaurant_heritages",
]
