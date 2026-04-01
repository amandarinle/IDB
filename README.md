# CS 373 Spring 2026 Group 53380_10

### Names and EIDs
Amanda Le(al58528), Yisu Li(yl46273), Manushri Malkapurapu(mm226296), Mark David Robertson(mdr3953)

### Git SHA
546b77166f5c765165b4805c61a01dcc2dfd6afa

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
