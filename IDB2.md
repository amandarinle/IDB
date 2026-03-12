# IDB2 — DiverseDishes

**GitLab Repository:** https://gitlab.com/amandaxle2024/cs373-spring-2025-53380_10  
**Website:** https://www.diversedishes.me  
**API:** https://api.diversedishes.me  
**Postman Docs:** https://diversedishes.postman.co  

---

# Part I: Technical Report

**Course:** CS 373 Spring 2026  
**Group:** 53380_10  
**Phase:** II  
**Due:** Wed, 11 Mar 2026  
**Team Members:** Amanda Le, Yisu Li, Manushri Malkapurapu, Mark David Robertson

---

## 1. Motivation

DiverseDishes is a cross-platform, responsive web application that highlights minority-owned restaurants, signature dishes, and cultural heritages across Texas. The site promotes civic engagement by giving visibility to underrepresented food cultures and the communities behind them.

Users can explore restaurants by cuisine and city, discover the cultural heritage behind each culinary tradition, and learn about individual dishes through rich multimedia content including embedded maps, cooking videos, Wikipedia articles, and recipe links.

**Technical goals for Phase II:**

- Migrate from static HTML to a dynamic React frontend consuming a live RESTful API.
- Build a Flask + SQLAlchemy backend backed by a cloud-hosted PostgreSQL database.
- Programmatically scrape and seed data from the Yelp API and Wikipedia API.
- Support pagination, filtering, and sorting on all three model pages.
- Deploy the frontend to AWS S3 + CloudFront and the backend to a cloud server, with CI/CD via GitLab pipelines.

---

## 2. User Stories

**Story 1 — Founding year visibility**
As someone who enjoys supporting newly opened minority-owned restaurants, I want to see when a restaurant was founded so I can prioritize newer businesses that may need support the most.
- *Implementation:* The `year_founded` field is stored as an integer in the `restaurants` table, sourced from Yelp and public listings, and displayed on each restaurant card and instance page.
- *Estimate:* 2 hours. *Actual:* 1.5 hours.

**Story 2 — Restaurant location**
As someone planning a dinner outing with friends, I want to easily find where a restaurant is located so we can coordinate meeting up.
- *Implementation:* Each restaurant instance page displays the full address sourced from Yelp, plus an embedded Google Maps iframe using latitude/longitude stored in the database.
- *Estimate:* 2 hours. *Actual:* 2 hours.

**Story 3 — Dietary and religious context**
As a person with religious dietary restrictions, I want to understand the cultural background of a restaurant so I can make informed choices about what fits my diet.
- *Implementation:* Each restaurant instance links to its associated Cultural Heritage model, which includes a `primary_religion` attribute displayed on the connected heritage card.
- *Estimate:* 1 hour. *Actual:* 1 hour.

**Story 4 — Dish discovery from a restaurant**
As a food blogger researching a new local restaurant, I want to see what dishes are associated with it so I can get a sense of what to order and write about.
- *Implementation:* Each restaurant instance page renders a grid of related dish cards, linked via the `restaurant_dishes` many-to-many association table.
- *Estimate:* 2 hours. *Actual:* 2 hours.

**Story 5 — Learning about a dish**
As a home cook who wants to expand my culinary skills, I want to learn about a new dish including its ingredients, preparation technique, and cultural history.
- *Implementation:* Each dish instance page embeds a YouTube cooking tutorial, links to a recipe on AllRecipes, displays the ingredient list, and includes a Wikipedia article embed for cultural context.
- *Estimate:* 3 hours. *Actual:* 3 hours.

---

## 3. RESTful API

The backend exposes a RESTful API at `https://api.diversedishes.me`. All list endpoints return paginated JSON with `items`, `page`, `per_page`, `total_items`, and `total_pages` fields.

### Test Endpoint

| Method | URL | Description |
|--------|-----|-------------|
| GET | `https://api.diversedishes.me/test` | Returns backend status and live record counts |

**Example response:**
```json
{
  "status": "backend working",
  "restaurants": 60,
  "heritages": 10,
  "dishes": 25
}
```

### Restaurants Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | `https://api.diversedishes.me/api/restaurants?page=1&per_page=12` | Paginated list of all restaurants |
| GET | `https://api.diversedishes.me/api/restaurants/<id>` | Single restaurant by numeric ID |
| GET | `https://api.diversedishes.me/api/restaurants/slug/<slug>` | Single restaurant by URL slug |

**Example list response (abbreviated):**
```json
{
  "items": [
    {
      "id": 1,
      "name": "Austin Japanese Restaurant 1",
      "slug": "austin-japanese-restaurant-1",
      "city": "Austin",
      "state": "TX",
      "cuisine_label": "Japanese",
      "year_founded": null,
      "heritage_summary": "Japanese culinary tradition",
      "rating": 4.2,
      "image_url": "https://..."
    }
  ],
  "page": 1,
  "per_page": 12,
  "total_items": 60,
  "total_pages": 5
}
```

### Heritages Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | `https://api.diversedishes.me/api/heritages?page=1&per_page=12` | Paginated list of cultural heritages |
| GET | `https://api.diversedishes.me/api/heritages/<id>` | Single heritage by numeric ID |
| GET | `https://api.diversedishes.me/api/heritages/slug/<slug>` | Single heritage by URL slug |

### Dishes Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | `https://api.diversedishes.me/api/dishes?page=1&per_page=12` | Paginated list of all dishes |
| GET | `https://api.diversedishes.me/api/dishes/<id>` | Single dish by numeric ID |
| GET | `https://api.diversedishes.me/api/dishes/slug/<slug>` | Single dish by URL slug |

Detail endpoints (`/api/<model>/<id>`) return full attributes plus arrays of related entities from the other two models under `related_heritages`, `related_dishes`, and `related_restaurants`.

---

## 4. Data Models

### 4.1 Restaurant

Represents a minority-owned restaurant in Texas. Sourced from the Yelp Places API.

| Attribute | Type | Description |
|-----------|------|-------------|
| id | Integer (PK) | Unique identifier |
| slug | String | URL-safe identifier |
| name | String | Restaurant name |
| city | String | Texas city |
| state | String | Always "TX" |
| cuisine_label | String | Primary cuisine type |
| year_founded | Integer | Year opened (if available) |
| heritage_summary | Text | Cultural background summary |
| rating | Float | Yelp star rating |
| price_level | String | Price range (e.g., "$$") |
| address | String | Street address |
| phone | String | Phone number |
| website_url | Text | Restaurant website |
| image_url | Text | Primary photo URL |
| latitude / longitude | Float | GPS coordinates for map embed |
| about_text | Text | Narrative description |
| yelp_business_id | String | Yelp unique identifier |

**Connections:** Many-to-many with Heritage (`restaurant_heritages`), many-to-many with Dish (`restaurant_dishes`).

### 4.2 Heritage (Cultural Heritage)

Represents a cultural community whose cuisine is featured on the site. Sourced from the Wikipedia API.

| Attribute | Type | Description |
|-----------|------|-------------|
| id | Integer (PK) | Unique identifier |
| slug | String | URL-safe identifier |
| name | String | Culture name (e.g., "Mexican") |
| country_name | String | Country of origin |
| region | String | Geographic region |
| migration_period | String | Period of migration to Texas |
| primary_religion | String | Dominant religion |
| flag_image_url | Text | Flag image URL |
| map_embed_url | Text | Google Maps embed URL for region |
| summary_text | Text | Wikipedia summary paragraph |
| history_text | Text | Historical context |
| gallery_images | JSON | Array of image URLs |

**Connections:** Many-to-many with Restaurant (`restaurant_heritages`), many-to-many with Dish (`dish_heritages`).

### 4.3 Dish

Represents a signature dish associated with a cultural heritage. Sourced from the Wikipedia API and TheMealDB API.

| Attribute | Type | Description |
|-----------|------|-------------|
| id | Integer (PK) | Unique identifier |
| slug | String | URL-safe identifier |
| name | String | Dish name |
| cuisine | String | Cuisine type |
| ingredients | JSON | Array of ingredient strings |
| dish_type | String | e.g., Breakfast, Main, Dessert |
| significance | Text | Cultural significance description |
| image_urls | JSON | Array of image URLs |
| video_url | Text | YouTube cooking video URL |
| recipe_url | Text | Link to recipe (AllRecipes) |
| wikipedia_title | String | Wikipedia article title for embed |

**Connections:** Many-to-many with Heritage (`dish_heritages`), many-to-many with Restaurant (`restaurant_dishes`).

---

## 5. Tools & Libraries

### Frontend

| Tool | Use |
|------|-----|
| React + Vite | Component-based SPA framework and build tool |
| React Router | Client-side routing between model, instance, and about pages |
| React Bootstrap | Responsive grid layout, cards, navbar, and pagination components |
| Node.js Test Runner | Frontend unit tests in `tests/*.mjs` |
| Selenium + ChromeDriver | Acceptance tests in `frontend/guitests.py` |

### Backend

| Tool | Use |
|------|-----|
| Flask | Python web framework serving the RESTful API |
| Flask-CORS | Cross-origin resource sharing for React frontend |
| Flask-Restless-NG | RESTful API structure helpers |
| SQLAlchemy | ORM defining models, relationships, and queries |
| psycopg | PostgreSQL database adapter |
| python-dotenv | `.env` environment variable loading |
| pytest | Backend unit and integration tests |
| black | Python code formatter |
| Docker | Containerized backend development image |

### Data Sources

| Source | Type | Use |
|--------|------|-----|
| Yelp Places API | REST API | Restaurant names, cities, ratings, addresses, images, coordinates |
| Wikipedia API (MediaWiki) | REST API | Heritage summaries, history text, gallery images |
| TheMealDB API | REST API | Dish ingredients, types, and video links |
| Google Maps | Embed | Location maps on restaurant and heritage instance pages |
| YouTube | Embed | Cooking tutorial videos on dish instance pages |
| AllRecipes | Link | Recipe links on dish instance pages |

### Infrastructure & Workflow

| Tool | Use |
|------|-----|
| AWS S3 + CloudFront | Frontend hosting with HTTPS and global CDN |
| PostgreSQL | Cloud-hosted relational database |
| GitLab CI/CD | Automated test and deploy pipeline on push to `main` |
| Namecheap | Custom `.me` domain registration |
| Postman | API design, documentation, and unit tests |
| Discord | Team communication and sprint coordination |
| Grammarly | Technical report proofreading |
| PlantUML | UML class diagram (`IDB2.uml`, `IDB2.uml.svg`) |
| GitLab REST API | Dynamically fetches commit and issue counts for the About page |

---

## 6. Hosting & Deployment

The production site runs across three servers:

- **Frontend:** React app built with Vite, deployed to AWS S3 as a static site and served via CloudFront with HTTPS. Accessible at `https://www.diversedishes.me` and `https://diversedishes.me`.
- **Backend:** Flask API running in a Docker container on a cloud VM. Accessible at `https://api.diversedishes.me`. Responds to a `/test` health check endpoint.
- **Database:** PostgreSQL instance hosted in the cloud, connected to the backend via the `DATABASE_URL` environment variable. Tables are defined via SQLAlchemy model classes and seeded using `backend/seed.py`.

Every push to the `main` branch triggers the GitLab CI/CD pipeline (`.gitlab-ci.yml`) which runs frontend unit tests, backend pytest tests, and Selenium acceptance tests, then builds the React app and deploys it to S3 with a CloudFront cache invalidation.

---

# Part II: AI Report

## Summary of AI Interactions

**Tools used:** GitHub Copilot (GPT-4-Codex), ChatGPT (GPT-4o).

- **Debugging help:** Explained why a local preview server failed on port 8000 and how to switch to a free port. Helped diagnose a Flask CORS misconfiguration that was blocking the React frontend from reaching the API in development.
- **Conceptual clarification:** Explained Bootstrap carousel and grid layout requirements. Clarified how SQLAlchemy many-to-many relationships work with association tables and `back_populates`. Explained how the `useMemo` hook prevents unnecessary recomputation of filtered and sorted lists on every React render.
- **Code improvement:** Suggested organizing custom CSS into a single `styles.css` file with clearly labeled sections per page type. Suggested extracting pagination logic into a reusable pattern across the three model pages.
- **Alternative approaches:** Suggested using `webdriver-manager` to automatically match ChromeDriver to the installed Chrome version in GitLab CI, instead of manually pinning a ChromeDriver version.

## Reflection on Use

Working with AI tools improved my understanding of how Bootstrap's carousel and grid classes interact, and how to structure SQLAlchemy relationships correctly. For the CSS, the AI suggested a layout that I adapted to match the site's existing color scheme and font choices — I kept the structural suggestion but rewrote the values to fit the DiverseDishes brand.

The AI occasionally suggested overly complex solutions, such as a custom pagination hook when React Bootstrap's built-in `Pagination` component handled the requirement cleanly. I detected this by testing the simpler built-in approach first and finding it sufficient. I kept AI suggestions when they saved boilerplate without hiding logic I needed to understand, and discarded them when they introduced unnecessary abstraction.

## Evidence of Independent Work

**Before** (plain color gradient background in splash slideshow):
```html
<div class="slideshow-slide" style="background: linear-gradient(135deg, #E84C3D 0%, #C1121F 100%);">
```

**After** (real photo with semi-transparent overlay for text readability):
```html
<div class="slideshow-slide" style="background-image: linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('../Photos/Sushi%20chef.png'); background-size: cover; background-position: center;">
```

The AI explained that CSS `background-image` supports multiple layers composited in order, so placing a semi-transparent gradient before the photo URL creates a dark overlay that keeps text readable over any image. This taught me that CSS rendering order matters when combining effects, and that gradients are treated as image values in the background shorthand property.

## Integrity Statement

"I confirm that the AI was used only as a helper (explainer, debugger, reviewer) and not as a code generator. All code submitted is my own work."