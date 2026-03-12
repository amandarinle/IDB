def serialize_restaurant_summary(restaurant):
    return {
        "id": restaurant.id,
        "slug": restaurant.slug,
        "name": restaurant.name,
        "city": restaurant.city,
        "state": restaurant.state,
        "cuisine_label": restaurant.cuisine_label,
        "year_founded": restaurant.year_founded,
        "heritage_summary": restaurant.heritage_summary,
        "rating": restaurant.rating,
        "price_level": restaurant.price_level,
        "address": restaurant.address,
        "image_url": restaurant.image_url,
    }


def serialize_heritage_summary(heritage):
    return {
        "id": heritage.id,
        "slug": heritage.slug,
        "name": heritage.name,
        "country_name": heritage.country_name,
        "region": heritage.region,
        "migration_period": heritage.migration_period,
        "primary_religion": heritage.primary_religion,
        "flag_image_url": heritage.flag_image_url,
        "map_embed_url": heritage.map_embed_url,
        "wikipedia_url": heritage.wikipedia_url,
        "num_restaurants": len(heritage.restaurants),
    }


def serialize_dish_summary(dish):
    return {
        "id": dish.id,
        "slug": dish.slug,
        "name": dish.name,
        "cuisine": dish.cuisine,
        "ingredients": dish.ingredients or [],
        "dish_type": dish.dish_type,
        "significance": dish.significance,
        "allergy_concerns": dish.allergy_concerns,
        "image_urls": dish.image_urls or [],
        "video_url": dish.video_url,
    }


def serialize_restaurant_detail(restaurant):
    payload = serialize_restaurant_summary(restaurant)
    payload.update(
        {
            "phone": restaurant.phone,
            "website_url": restaurant.website_url,
            "menu_image_url": restaurant.menu_image_url,
            "short_description": restaurant.short_description,
            "about_text": restaurant.about_text,
            "signature_experience_text": restaurant.signature_experience_text,
            "why_go_text": restaurant.why_go_text,
            "yelp_business_id": restaurant.yelp_business_id,
            "latitude": restaurant.latitude,
            "longitude": restaurant.longitude,
            "related_heritages": [
                serialize_heritage_summary(heritage) for heritage in restaurant.heritages
            ],
            "related_dishes": [serialize_dish_summary(dish) for dish in restaurant.dishes],
        }
    )
    return payload


def serialize_heritage_detail(heritage):
    payload = serialize_heritage_summary(heritage)
    payload.update(
        {
            "summary_text": heritage.summary_text,
            "history_text": heritage.history_text,
            "wikipedia_title": heritage.wikipedia_title,
            "gallery_images": heritage.gallery_images or [],
            "related_restaurants": [
                serialize_restaurant_summary(restaurant)
                for restaurant in heritage.restaurants
            ],
            "related_dishes": [serialize_dish_summary(dish) for dish in heritage.dishes],
        }
    )
    return payload


def serialize_dish_detail(dish):
    payload = serialize_dish_summary(dish)
    payload.update(
        {
            "short_description": dish.short_description,
            "story_text": dish.story_text,
            "allergy_concerns": dish.allergy_concerns,
            "recipe_url": dish.recipe_url,
            "wikipedia_title": dish.wikipedia_title,
            "wikipedia_url": dish.wikipedia_url,
            "related_heritages": [serialize_heritage_summary(heritage) for heritage in dish.heritages],
            "related_restaurants": [
                serialize_restaurant_summary(restaurant)
                for restaurant in dish.restaurants
            ],
        }
    )
    return payload
