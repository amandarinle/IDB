# Part I: Technical Report (Stage III)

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