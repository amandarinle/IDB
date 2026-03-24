# List Query API Guide

This file documents the backend support that was added for filtering, sorting, searching, and search-term highlighting on the three model list pages.

The frontend can keep using the existing list endpoints and pass query parameters on the same requests.

## Shared Query Parameters

All three list endpoints support these shared parameters:

- `page`: 1-based page number
- `per_page`: page size
- `search`: free-text search query
- `sort_by`: sort field
- `sort_order`: `asc` or `desc`

Notes:

- If `sort_order` is missing, the backend uses ascending order.
- If `sort_by` is invalid, the backend falls back to the default name sort.
- If `search` is present and `sort_by` is not provided, results are sorted by backend relevance score.

## Restaurants

Endpoint:

- `GET /api/restaurants`

Supported filters:

- `cuisine`
- `cuisine_label`
- `city`

Supported `sort_by` values:

- `name`
- `cuisine`
- `cuisine_label`
- `city`
- `year`
- `year_founded`
- `heritage`
- `heritage_summary`

Search checks these fields:

- `name`
- `city`
- `cuisine_label`
- `heritage_summary`
- `short_description`
- `about_text`

Example:

```text
/api/restaurants?cuisine=Mexican&city=Austin&sort_by=year&sort_order=asc&page=1&per_page=50
```

```text
/api/restaurants?search=austin mexican
```

## Cultural Heritage

Endpoint:

- `GET /api/heritages`

Supported filters:

- `region`
- `religion`
- `primary_religion`

Supported `sort_by` values:

- `name`
- `region`
- `migration`
- `migration_period`
- `religion`
- `primary_religion`
- `restaurants`
- `num_restaurants`

Search checks these fields:

- `name`
- `country_name`
- `region`
- `primary_religion`
- `summary_text`
- `history_text`

Example:

```text
/api/heritages?region=East%20Asia&religion=Shinto%20and%20Buddhism&sort_by=restaurants&sort_order=desc
```

```text
/api/heritages?search=ethiopia orthodox
```

## Dishes

Endpoint:

- `GET /api/dishes`

Supported filters:

- `cuisine`
- `type`
- `dish_type`

Supported `sort_by` values:

- `name`
- `cuisine`
- `type`
- `dish_type`
- `significance`

Search checks these fields:

- `name`
- `cuisine`
- `dish_type`
- `significance`
- `short_description`
- `ingredients`
- `story_text`

Example:

```text
/api/dishes?cuisine=Mexican&type=Soup&sort_by=significance&sort_order=asc
```

```text
/api/dishes?search="sour soup" filipino
```

## Search Behavior

Search is designed to be Google-like within the backend constraints:

- Queries are split on whitespace into multiple terms.
- Quoted phrases are preserved as a single term.
- Matching is case-insensitive.
- Multiple terms must all match somewhere across the configured search fields.
- Different terms can match different fields.

Examples:

- `search=austin mexican`
- `search=ethiopia orthodox`
- `search="sour soup" filipino`

## Search Highlight Metadata

When a request includes `search`, each matching item includes a `search_meta` object.

Shape:

```json
{
  "search_meta": {
    "score": 36,
    "matched_terms": ["austin", "mexican"],
    "highlights": {
      "name": [
        {"text": "Austin", "match": true},
        {"text": " Mexican House", "match": false}
      ]
    }
  }
}
```

Meaning:

- `score`: backend relevance score
- `matched_terms`: normalized terms that matched
- `highlights`: per-field text segments for rendering highlights

Important:

- The backend does not return HTML.
- The frontend should render the existing card layout as usual and optionally use `search_meta.highlights` to wrap matching segments in `<mark>` or another highlight style.
- If a field is not present inside `highlights`, that field did not contain a highlighted match.
- If `search` is not provided, `search_meta` is omitted.

## Frontend Rendering Hint

The frontend can render highlight segments like this:

```jsx
segments.map((segment, index) =>
  segment.match ? <mark key={index}>{segment.text}</mark> : <span key={index}>{segment.text}</span>
)
```

If highlight metadata is not needed, the frontend can continue using the original card fields directly.

## Response Compatibility

The base list response shape is unchanged:

- `items`
- `page`
- `per_page`
- `total_items`
- `total_pages`

The only extra field added on search results is `search_meta` inside each item.

## Current Test Coverage

Pytest coverage for this functionality is in:

- [backend/tests/test_list_queries.py](/Users/liliyisu/Desktop/cs373-spring-2025-53380_10/backend/tests/test_list_queries.py)

Covered areas include:

- filters for all three model pages
- sort controls for all three model pages
- multi-term search
- quoted phrase search
- highlight metadata
- invalid sort fallback
