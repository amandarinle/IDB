# DiverseDishes: Phase 2 Technical Report

Course: CS 373 Spring 2026  
Group: 53380_10  
Team Members: Amanda Le, Yisu Li, Manushri Malkapurapu, Mark Robertson

---

# 1. Motivation

DiverseDishes is a web platform designed to highlight minority-owned restaurants, culturally significant dishes, and the cultural heritage behind them across Texas.

Phase 2 of the project focuses on transitioning from a mostly static frontend to a dynamic full-stack architecture. The primary goal was to introduce a backend API that supports structured data retrieval and allows the frontend to dynamically load content instead of embedding static data directly into pages.

From a technical perspective, the project introduces a Flask backend that exposes RESTful API endpoints for restaurants, dishes, and cultural heritage models. These endpoints allow the frontend to retrieve and display information dynamically. The backend also integrates multiple external APIs to enrich the cultural and culinary data presented on the site.

Key technical motivations include:

• Implementing RESTful API endpoints for restaurants, dishes, and cultural heritage models  
• Supporting dynamic data loading to improve performance and scalability  
• Integrating external APIs to enrich cultural and culinary information  
• Organizing backend logic into modular Flask blueprints  
• Supporting containerized development environments using Docker  

These improvements create a scalable architecture where the frontend handles presentation and the backend handles data retrieval and API aggregation.

---

# 2. User Stories

As a frequent user, I want to dynamically load more results upon request so that the initial loading of each model page does not take too long.

To support this requirement, model pages load data incrementally instead of retrieving all instances at once. The frontend makes API requests that return subsets of data, allowing additional instances to be loaded through pagination or additional requests. This improves performance and prevents long initial load times when datasets grow larger.

---

As an adventurous person that loves to try new experiences, I want to see how many options I have so that I know how many restaurants, dishes, or cultures are available.

Each model page displays the total number of instances returned by the API. This allows users to quickly understand the size of the dataset they are exploring and provides additional context for browsing available options.

---

As someone exploring a new cuisine and its cultural heritage, I want to understand what the images are depicting.

To address this requirement, cultural heritage pages include captions and descriptions for images. These captions provide context about landmarks, cultural traditions, or historical scenes shown in the images. Descriptions help users understand the cultural significance of the visual content and improve accessibility.

---

As a home cook, I want to recreate one of the dishes I found through DiverseDishes without leaving the website.

Dish instance pages retrieve recipe data and ingredient lists using TheMealDB API. This information is displayed directly on the page, allowing users to view ingredients and cooking instructions without being redirected to external sites.

---

As someone with food allergies, I want to see potential allergy concerns for dishes so that I can avoid possible health risks.

Dish model cards and instance pages include allergy-related attributes and ingredients when available. These attributes are displayed prominently so that users can identify potential allergens before exploring additional dish information.

---

# 3. RESTful API

The backend service is implemented using Flask and exposes RESTful endpoints that allow the frontend to retrieve model data dynamically.

## Restaurants API

GET /api/restaurants  
GET /api/restaurants/<id>

These endpoints return restaurant attributes including:

• name  
• location (city and state)  
• year founded  
• cultural heritage  
• cuisine categories  
• rating  

---

## Heritage API

GET /api/heritages  
GET /api/heritages/<id>

These endpoints return cultural heritage data including:

• cultural origin  
• region  
• migration history  
• primary religion  
• number of associated restaurants  

---

## Dishes API

GET /api/dishes  
GET /api/dishes/<id>

These endpoints return dish attributes including:

• cuisine  
• ingredients  
• cultural significance  
• associated media  
• recipe information  

---

## External APIs

External APIs are used to enrich model data.

REST Countries API  
Used to retrieve country flags and regional information for cultural heritage pages.

MediaWiki API  
Used to retrieve cultural summaries and contextual background information.

TheMealDB API  
Used to retrieve recipe instructions, ingredient lists, and dish images.

---

# 4. Models

The system contains three primary models: Restaurants, Dishes, and Heritage.

## Restaurants Model

Represents restaurant entities included in the platform.

Attributes:

• id  
• name  
• city  
• state  
• year_founded  
• rating  
• heritage  
• cuisine_types  
• image_url  

Restaurants connect to both heritage and dish entities.

---

## Dishes Model

Represents dishes associated with cultural cuisines.

Attributes:

• id  
• name  
• cuisine  
• ingredients  
• type  
• cultural significance  
• allergy_information  
• images  
• video_url  
• recipe_data  

Dish pages combine internal data with information retrieved from TheMealDB API.

---

## Heritage Model

Represents cultural heritage categories connected to cuisines.

Attributes:

• id  
• name  
• region  
• migration_year  
• primary_religion  
• number_of_restaurants  
• images  
• descriptions  

Cultural pages integrate information retrieved from REST Countries and MediaWiki APIs.

---

# 5. Tools

Frontend

• HTML5  
• CSS3  
• Bootstrap 5  
• Vanilla JavaScript  

Backend

• Python  
• Flask  
• Flask-CORS  
• SQLAlchemy  

Development Tools

• Git  
• GitLab  
• Postman  
• Docker  
• VS Code  

External APIs

• REST Countries API  
• MediaWiki API  
• TheMealDB API  
• Google Maps embeds  
• YouTube embeds  

Writing Tools

• Grammarly (used for grammar and style improvements)

---

# 6. Hosting

Domain  
diversedishes.me

Hosting Platform  
Amazon Web Services (AWS)

Infrastructure

• Frontend deployed as a static site  
• Backend Flask service deployed as an API server  
• Docker containers used for consistent development environments  

Git Workflow

Two primary branches are used:

develop – active development branch  
main – production-ready branch