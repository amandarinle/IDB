from querying import (
    FilterSpec,
    ListQueryConfig,
    SearchField,
    SortSpec,
    build_highlight_segments,
    build_list_payload,
    parse_search_terms,
)


def test_parse_search_terms_supports_many_terms_and_quoted_phrases():
    terms = parse_search_terms('mexican "sour soup" MEXICAN houston')

    assert [term.normalized for term in terms] == ["mexican", "sour soup", "houston"]


def test_build_highlight_segments_marks_case_insensitive_matches():
    terms = parse_search_terms("austin mexican")
    segments = build_highlight_segments("Austin Mexican House", terms)

    assert "".join(segment["text"] for segment in segments) == "Austin Mexican House"
    assert [segment["text"] for segment in segments if segment["match"]] == ["Austin", "Mexican"]


def test_build_list_payload_applies_filter_sort_search_and_highlight_metadata():
    items = [
        {
            "id": 1,
            "name": "Austin Mexican House",
            "city": "Austin",
            "cuisine": "Mexican",
            "summary": "Community dining in Austin",
        },
        {
            "id": 2,
            "name": "Dallas Japanese Cafe",
            "city": "Dallas",
            "cuisine": "Japanese",
            "summary": "Comfort food in Dallas",
        },
    ]

    config = ListQueryConfig(
        default_sort_by="name",
        filters=(FilterSpec(("cuisine",), lambda item: item["cuisine"]),),
        sort_aliases={"name": "name", "city": "city"},
        sort_specs={
            "name": SortSpec(lambda item: item["name"]),
            "city": SortSpec(lambda item: item["city"]),
        },
        search_fields=(
            SearchField("name", lambda item: item["name"], weight=10),
            SearchField("city", lambda item: item["city"], weight=6),
            SearchField("summary", lambda item: item["summary"], weight=4),
        ),
    )

    payload = build_list_payload(
        items,
        {
            "page": "1",
            "per_page": "10",
            "cuisine": "Mexican",
            "search": "austin mexican",
            "sort_by": "name",
            "sort_order": "asc",
        },
        config,
        lambda item: {"id": item["id"], "name": item["name"], "city": item["city"]},
        default_per_page=12,
        max_per_page=50,
    )

    assert payload["total_items"] == 1
    result = payload["items"][0]
    assert result["name"] == "Austin Mexican House"
    assert result["search_meta"]["matched_terms"] == ["austin", "mexican"]
    assert "name" in result["search_meta"]["highlights"]
