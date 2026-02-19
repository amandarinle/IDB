# DiverseDishes: Phase 1 Technical Report

**Course:** CS 373 Spring 2026  
**Group:** 53380_10  
**Date:** February 2026  
**Team Members:** Amanda Le, Yisu Li, Manushri Malkapurapu, Mark Robertson  

---

## 1. Motivation

DiverseDishes is designed to provide a web platform for showcasing minority-owned restaurants, signature dishes, and their associated cultural heritage.  

**Technical Motivations:**

- Enable scalable multimedia content integration (images, videos, maps, embedded articles).  
- Provide a foundation for RESTful API consumption in future phases.  
- Maintain modular and reusable HTML/CSS/JS components for restaurants, dishes, and cultural heritage.  

---

## 2. User Stories

- As someone who enjoys supporting small minority-owned restaurants, I want to be able to see when the restaurant was founded. I hope to target restaurants that have recently started. I'd like to support these restaurants when they may need business the most.
    - To address this requirement, we introduced a year_founded attribute in the Restaurant model. This field is stored as an integer and rendered directly on each restaurant’s instance page.
    - Founding year information was collected from restaurant websites, Yelp listings, or publicly available sources when possible.

- As someone deciding where to eat with friends, I want the ability to easily locate the restaurant. I hope to be able to coordinate with my friends on where to meet. A map coule be helpful for this purpose.
    - To address this, we included the addresses within every instance page of the restaurant model
    - Each restaurant instance stores the city, state, and address (info found on Yelp)

- As a religious person with certain dietary restrictions, I'd like to be able to identify which restaurants fit my requirements. I am looking for the ability to see an attribute that describes the an associated religion. This will help me avoid restaurants that most likely don't fit my dietary constraints. 
    - To address this, we provide an image of the restaurant menu on the instance pages of the restaurant model
    - Also on the instance page of a restaurant, the connecting culture model card has a religion attribute in which assumptions can be drawn from

- As a food blogger who has heard about a new local restaurant, I want to learn more about the dishes at that restaurant. I want this information to get an idea of what to order. It would be helpful if I could be directed toward information on the dishes that restaurant served when researching the restaurant. 
    - To address this, we provide a connection to the dishes model on a related dish to that restaurant

- As a Texas diner who likes to try new food, I want to learn about the food that I am trying for the first time. I like to use this information to expand my culinary skillset in terms of ingredients & techniques I use in my own cooking.  It would be helpful to have this information for specific dishes. 
    - To address this, we include multimedia youtube videos on tutorials and links to a recipe for each dish model instance 

---

## 3. RESTful API / Data Sources

| Source | Type | Link | Description |
|--------|------|------|-------------|
| Yelp API | REST API | [Yelp API](https://business.yelp.com/data/products/places-api/) | Queried restaurant information via GET requests to business search endpoint with filters for cuisine type, city, and state. Parsed name, location, rating, and cuisine fields to populate the restaurant model. |
| Wikipedia API | REST API | [MediaWiki API](https://www.mediawiki.org/wiki/API:Action_API) | Queried for articles on cultural and historical information. Used for multimedia, historical context, and embedded articles on instance pages. |
| YouTube | Embeds | [YouTube](https://www.youtube.com/) | Embedded cooking tutorial videos for dishes instances. |
| Google Maps | Embeds | [Google Maps Platform](https://mapsplatform.google.com/lp/maps-apis/) | Embedded maps to highlight regions of origin for cultural heritage instances. |
| AllRecipes | HTML | [AllRecipes](https://www.allrecipes.com/) | Linked recipes as part of dish instances. |

---

## 4. Data Models

### 4.1 Restaurants Model

Represents individual restaurant entities. Attributes:

- `name`, `slug` (instance page URL)  
- `city`, `state`  
- `year_founded`  
- `heritage`  
- `cuisines` (array)  
- `rating`  
- `image_url`  

Data was aggregated from Yelp and OpenTable APIs, normalized, and stored in structured JSON format. Supports filtering, search, and linking to related cultural and dish instances.  

**Example:**
```json
{
  "name": "Eldorado Cafe",
  "city": "Austin",
  "state": "TX",
  "year_founded": 1978,
  "heritage": "Mexican-American fusion",
  "cuisines": ["Mexican", "Tex-Mex"],
  "rating": 4.5,
  "image_url": "Photos/restaurant3.png",
  "slug": "restaurant3.html"
}
```

### 4.2 Dishes Model

Captures culinary items associated with cultural heritages. Attributes:

- `name`, `slug` (instance page url)
- `cuisine`
- `ingredients` (array)
- `type` (e.g., Breakfast, Main)
- `significance`
- `images` (array of image filenames)
- `video_url`
- `recipe_url`

Information sourced from Wikipedia, AllRecipes, and YouTube. Each instance page embeds images, cooking video, historical context, and recipe links.

**Example:**
```json
{
  "name": "Chilaquiles",
  "cuisine": "Mexican",
  "ingredients": ["Tortilla", "Salsa", "Eggs"],
  "type": "Breakfast",
  "significance": "Traditional comfort dish",
  "images": ["chilaquiles.jpg", "chilaquiles2.jpg"],
  "video": "https://www.youtube.com/embed/MpOBf4K_2KA",
  "recipe_link": "https://www.allrecipes.com/recipe/45729/chilaquiles-ii/"
}
```

### 4.3 Culture Model

Represents a cultural heritage and its influence on cuisine. Attributes:

- `name`, `slug`
- `region of origin`
- `migration history`
- `primary_religion`
- `flag image`
- `historical_images` (array)
- `References to associated dishes and restaurants`

Data collected from Wikipedia API and related sources. Provides multimedia and textual context linking restaurants and dishes to culture.

**Example:**
```json
{
  "name": "Mexican",
  "region": "Mexico",
  "migration_period": "1900s–present",
  "primary_religion": "Catholicism",
  "restaurants": ["Eldorado Cafe"],
  "flag": "Photos/Flag_of_Mexico.jpg",
  "images": ["mexican-culture.jpg", "mexico-landmark.jpg"],
  "wikipedia": [
      "https://en.wikipedia.org/wiki/Mexico",
      "https://en.wikipedia.org/wiki/History_of_Mexican_Americans_in_Texas"
  ]
}
```

### 5. Tools & Libraries

Frontend:
- HTML5, CSS3, Bootstrap 5
- Google Fonts: Poppins
- Vanilla JavaScript

Media & Data:
- Yelp API (REST API)
- Wikipedia API (REST API)
- YouTube embeds
- AllRecipes links
- Google Maps embeds

Utilities:
- Grammarly (proofreading)
- Git & GitLab (version control & collaborative development)
- Postman (programmically collecting desired information on models via GET requests)

### 6. Hosting / Deployment

- Website Domain: diversedishes.me
- Hosting Platform: AWS (Amazon Web Services)
- Branches:
    - develop – active development branch
    - main – production-ready branch

