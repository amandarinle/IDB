# CS 373 Spring 2026 Group 53380_10

### Names and EIDs
Amanda Le(al58528), Yisu Li(yl46273), Manushri Malkapurapu(mm226296), Mark David Robertson(mdr3953)

### Git SHA
3b7e0f4d820c3f7b44b147897884c24ac70f3a50

### Git URL
https://gitlab.com/amandaxle2024/cs373-spring-2025-53380_10

### Project Leader
Amanda Le

### Link to Website
https://www.diversedishes.me/

### Estimated completion time for each member
Amanda Le: 10h
Yisu Li: 8h
Manushri Malkapurapu: 8h
Mark David Robertson: 8h

### Actual completion time for each member 
Amanda Le: 10h
Yisu Li: 12h
Manushri Malkapurapu: 9h
Mark David Robertson: 7h

### Comments
none

**Canvas / Discord group number**  
Group #: 53380_10  

**Names of the team members:**  
Amanda Le, Yisu Li, Manushri Malkapurapu, Mark David Robertson 

**Name of the project (alphanumeric, no spaces, max 32 chars; this will also be your URL):**  
DiverseDishes  

**The proposed project:**  
DiverseDishes is a cross-platform web application that highlights **minority-owned restaurants, chefs, and signature dishes** in Texas with a focus on **cultural education**. Users can explore restaurants, learn about chefs, and discover dishes while understanding their cultural heritage, historical context, and social impact. The app promotes civic engagement by giving visibility to underrepresented food cultures and minority-owned culinary businesses.  

**URLs of at least three data sources that you will programmatically scrape (at least one must be a RESTful API) (be very sure about this):**  
1. Yelp Places API (RESTful API): https://docs.developer.yelp.com/docs/places-intro
2. OpenTable API (RESTful API): https://opentable.herokuapp.com/api 
3. chef/food blogs and recipe sites (not RESTful): (for example) https://www.tasteatlas.com/

**At least three models:**  
1. Restaurants  
2. Chefs  
3. Dishes  

**Estimated number of instances of each model:**  
- Restaurants: 65+  
- Chefs: 45+
- Dishes: 100+  

**Each model has many attributes, with five shown on cards for filtering or sorting, and connects to two other models:**  

---

### **Model 1: Restaurants**
**Attributes for cards (can be filtered):**  
1. Name - Restaurant name (filter alphabetically)
2. Cuisine type - e.g. Soul, Indian, Mexican, etc.(filterable/sortable)
3. City / Neighborhood - Location within Texas (filterable)
4. Year founded - Age of restaurant (sortable)
5. Cultural notes / heritage - From Yelp, OpenTable, company website, or culture blog (sortable)

**Connections:** Chefs, Cultural Heritage  

**Media:**  
- Google Maps embed for location (drawn from Texas cities) 
- Images of restaurant or cultural décor 
- Images of owners and cultural background (flag)
- Yelp/OpenTable review feeds 

---

### **Model 2: Cultural Heritage**
**Attributes for cards (filter/sort friendly):**  
1. Name - Culture group name (Mexican, Vietnamese, Ethiopian, etc) (filterable alphabetically)
2. Region of origin – Country or geographic region  (filterable by continent/region)
3. Immigration history in Texas – Year of major migration (sortable) 
4. Primary Religion – Buddhist, Cathoic, Islam, ec.(filterable)
5. Number of associated restaurants – can be computd from our data (sortable)

**Connections:** Restaurants, Dishes  

**Media:**  
- embedded map showing country/region of origin
- historical and cultural images 
- wikepedia on the country of origin 

---

### **Model 3: Dishes**
**Attributes for cards (filter/sort friendly):**  
1. Name – Name of the dish (filterable alphabetically)
2. Cuisine type – e.g., Soul, Indian, Mexican (filterable)
3. Traditional ingredients – Key ingredients (filterable by main ingredient)  
4. Dish type (appetizer, main, dessert) – Appetizer, Main, Dessert (filterable)
5. Cultural significance / story – From Yelp/OpenTable or media mentions (sortable)

**Connections:** Restaurants, Cultural Heritage  

**Media:**  
- Images of the dish, including traditional presentation  
- Embedded cooking video showing preparation and cultural context 
- historical context (images, further reading, etc.) 
- recipe link or pdf download

---

**Describe three questions that your site will answer:**  
1. What is the cultural and historical significance of dishes served at minority-owned restaurants in Texas?  
2. Who are the chefs that are preserving and innovating their culinary heritage, and what are their stories?  
3. How do restaurants contribute to cultural education and community engagement in their neighborhoods?  

---

## Unit Test Convention and Accurate Counting

### Test folder structure

- `tests/amanda_tests.mjs`
- `tests/yisu_tests.mjs`
- `tests/manushri_tests.mjs`
- `tests/david_tests.mjs`
- Shared counting logic: `js/about_stats_logic.mjs`

### Rule for writing tests

- Each team member writes tests only in their own test file.
- Use Node test style with `test(...)` or `it(...)`.
- Keep tests as executable unit tests (not plain comments).

### How per-member unit tests are counted

- `about.html` fetches each member's test file.
- The counter scans source and counts lines containing `test(` or `it(` (comments ignored).
- Count from each test file is shown on that member card.
- Total unit tests = sum of all four member counts.

### Run all tests locally

```bash
node --test tests/*_tests.mjs
```

### Why this is accurate for this project

- Ownership is explicit by file.
- Counting logic is deterministic and repeatable.
- The same logic is validated by unit tests in all four member files.

---

## CI/CD Auto Update and AWS Deploy (main branch)

This project is configured so every push to `main` will:

1. Run unit tests (`node --test tests/*_tests.mjs`)
2. Run backend pytest checks
3. Build the frontend once with Vite
4. Deploy the latest site files to AWS S3
5. Invalidate CloudFront cache (if distribution ID is provided)

### Required GitLab CI/CD Variables

Add these in GitLab: **Settings → CI/CD → Variables**

- `VITE_API_URL`
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_DEFAULT_REGION`
- `S3_BUCKET_NAME`
- `CLOUDFRONT_DISTRIBUTION_ID` (optional but recommended)

## Architecture of Repo
backend: backend for website
    cache
    models
    routes
    services
    tests
css: style
frontend:
    public
    src
js: javascript file about react
node_modules
tests: tests for 
.gitignore: files to ignore when pushing to git
.html files: initial pages from phase I
IDB.tr.md: technical report for phase I
IDB.ai.md: AI report for phase I
IDB2.tr.md: technical report for phase II
IDB2.ai.md: AI report for phase III
IDB3.tr.md: technical report for phase III
IDB3.tr.md: technical report for phase III
makefile
README.md


### Result

- Commits/issues stats continue updating dynamically from GitLab API on page load.
- Unit test counts update automatically because the About page now reads GitLab source directly.
- The production site updates on every push to `main`.
- Built asset files are cached aggressively, while HTML is uploaded with `no-cache` headers so the latest page shell is visible immediately after deploy.


### IDB3 AI report
## Summary of AI Interactions

Tools used:

ChatGPT (GPT-5.3)  
GitHub Copilot (GPT-5.2-Codex)

In Stage III, AI tools were primarily used to support implementation of search, filtering, and sorting features, as well as debugging frontend-backend integration.

AI helped with:

- Debugging API query issues (e.g., filters not returning expected results)  
- Understanding how to structure query parameters for filtering and sorting  
- Connecting React state to backend API calls  
- Troubleshooting frontend behavior when search and filter inputs did not update results  

AI was also used to clarify how to implement filtering on JSON fields (such as ingredients) and how to extend existing query logic without breaking current functionality.

## Reflection on Use

AI was helpful in understanding how to extend an existing system rather than building new features from scratch.

For example, ingredient filtering was implemented by following the same pattern used for cuisine and type filters. This reinforced the importance of consistency in software design.

It helped us clarify how frontend inputs (like search bars and dropdowns) trigger API requests and dynamically update the UI.

We did not rely on AI to generate full solutions. Instead, we used it to guide debugging and validate our approach. All final implementations were tested locally and integrated into our existing architecture.


## Evidence of Independent Work

Before:
if (filterCuisine) params.set("cuisine", filterCuisine);
if (filterType) params.set("type", filterType);

After:
if (filterCuisine) params.set("cuisine", filterCuisine);
if (filterType) params.set("type", filterType);
if (filterIngredient) params.set("ingredient", filterIngredient);

This change helped extended the existing filtering system rather than replacing it, to also account for ingredient filtering. 

## Integrity Statement

"I confirm that the AI was used only as a helper (explainer, debugger, reviewer) and not as a code generator. All code submitted is my own work."

### IDB3 Technical report
## 1. Motivation

In Phase II, we developed a full-stack application with a React frontend and Flask backend that allowed users to browse restaurants, dishes, and cultural heritage data.

In Stage III, our focus shifted to improving usability, scalability, and data exploration. As our dataset grew, it became inefficient for users to manually browse through large lists of items.

To address this, we implemented search, filtering, and sorting functionality across all models, allowing users to quickly find relevant results. We also introduced a more thorough search system with more filters, refined instance pages, and expanded testing coverage.

The primary goal of this phase was to make the application more interactive and user-friendly while maintaining a clean and scalable backend architecture.

## 2. User Stories (Stage III)

**Story 11 — Filter restaurants by cuisine**  
Users can filter restaurants by cuisine to quickly find relevant options.

- Implementation: Added cuisine filter using query parameters in `/api/restaurants`.

**Story 12 — Filter restaurants by location**  
Users can filter restaurants by city to view nearby options.

- Implementation: Location filter connected to backend query logic.

**Story 13 — Filter heritage by region**  
Users can filter cultural heritage by region to compare related cultures.

- Implementation: Region filter added to `/api/heritages`.

**Story 14 — Filter dishes by ingredient**  
Users can filter dishes by ingredient to accommodate dietary restrictions.

- Implementation: Ingredient filter implemented using the JSON `ingredients` field in `/api/dishes`.

**Story 15 — Search dishes by name**  
Users can search for specific dishes instead of scrolling through all results.

- Implementation: Search parameter added to backend query logic and connected to frontend search bar.

## 3. API Enhancements

In Stage III, we extended our existing REST API to support dynamic querying.

Each endpoint now supports:

- `search` → keyword-based search  
- filter parameters → cuisine, location, region, ingredient  
- `sort_by` and `sort_order` → sorting results  
- `page`, `per_page` → pagination  

Filtering, searching, and sorting are handled server-side to ensure consistent results and reduce frontend complexity.

We documented all query parameters and usage in `LIST_QUERY_API.md`.

## 4. Filtering, Searching, and Sorting

We implemented a unified system for filtering, searching, and sorting across all models.

- **Filtering:** Users select attributes (e.g., cuisine, ingredient), which are sent as query parameters to the backend.
- **Searching:** Users input keywords that are matched across model attributes.
- **Sorting:** Results can be ordered by selected fields.
- **Pagination:** Limits data returned per request for performance.

These features significantly improve usability by allowing users to quickly refine results instead of manually browsing.

## 5. Global Search Page

We introduced a **global search page** that allows users to search across multiple models from a single interface.

This feature improves discoverability by enabling users to explore restaurants, dishes, and heritage simultaneously instead of navigating each model separately.

## 6. Frontend Improvements

We refined frontend components to better support dynamic data interaction.

Key updates include:

- Integration of search bars and filter dropdowns  
- Real-time UI updates based on user input  
- Improved navigation between models  
- Cleaner and more consistent card layouts  

We also improved instance pages to display more detailed information in a structured format.

## 7. Testing

We expanded testing coverage in this stage and did the following:

- Added unit tests for backend query logic  
- Added integration tests for API responses  
- Added Selenium tests for frontend interactions (search, filter, navigation)  

These tests ensure correctness and prevent regressions as features were added.

## 8. Postman & Documentation

We updated our Postman collection to reflect new functionality:

- Search queries  
- Filter queries  
- Sorting parameters  

We also documented query usage in `LIST_QUERY_API.md`, providing clear guidance for how to use the API.

## 9. Architecture Impact

Stage III maintained the same overall architecture (React frontend + Flask backend), but significantly enhanced how data flows through the system.

By shifting filtering and searching logic to the backend, we improved:

- Performance  
- Scalability  
- Consistency across models  


## 10. Summary

Stage III focused on improving user experience and data accessibility.

By adding search, filtering, sorting, a global search page, and expanded testing, we transformed the application from a static browsing experience into a dynamic and efficient data exploration tool.
