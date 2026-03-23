import re
from dataclasses import dataclass
from typing import Any, Callable

from utils import clamp_per_page, paginated_payload, parse_page


TOKEN_PATTERN = re.compile(r'"([^"]+)"|(\S+)')


@dataclass(frozen=True)
class FilterSpec:
    param_names: tuple[str, ...]
    accessor: Callable[[Any], Any]


@dataclass(frozen=True)
class SortSpec:
    accessor: Callable[[Any], Any]
    value_type: str = "string"


@dataclass(frozen=True)
class SearchField:
    name: str
    accessor: Callable[[Any], Any]
    weight: int


@dataclass(frozen=True)
class SearchTerm:
    raw: str
    normalized: str


@dataclass(frozen=True)
class ListQueryConfig:
    default_sort_by: str
    filters: tuple[FilterSpec, ...]
    sort_aliases: dict[str, str]
    sort_specs: dict[str, SortSpec]
    search_fields: tuple[SearchField, ...]


def stringify_value(value: Any) -> str:
    if value is None:
        return ""
    if isinstance(value, list):
        return ", ".join(str(item) for item in value if item is not None and str(item).strip())
    return str(value)


def normalize_text(value: Any) -> str:
    text = stringify_value(value).casefold()
    text = re.sub(r"[^\w\s]", " ", text, flags=re.UNICODE)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def parse_search_terms(raw_query: str | None) -> list[SearchTerm]:
    if not raw_query:
        return []

    parsed_terms = []
    seen_terms = set()
    for phrase, word in TOKEN_PATTERN.findall(raw_query):
        raw_term = (phrase or word).strip()
        normalized_term = normalize_text(raw_term)
        if not normalized_term or normalized_term in seen_terms:
            continue
        parsed_terms.append(SearchTerm(raw=raw_term, normalized=normalized_term))
        seen_terms.add(normalized_term)
    return parsed_terms


def parse_sort_order(raw_order: str | None) -> str:
    if (raw_order or "").strip().casefold() in {"desc", "descending"}:
        return "desc"
    return "asc"


def first_present_arg(args, names: tuple[str, ...]) -> str | None:
    for name in names:
        value = args.get(name)
        if value is not None and str(value).strip():
            return str(value).strip()
    return None


def value_matches_filter(candidate: Any, expected: str) -> bool:
    normalized_expected = normalize_text(expected)
    if isinstance(candidate, list):
        return any(normalize_text(item) == normalized_expected for item in candidate)
    return normalize_text(candidate) == normalized_expected


def apply_filters(items: list[Any], args, filters: tuple[FilterSpec, ...]) -> list[Any]:
    filtered_items = list(items)
    for filter_spec in filters:
        raw_value = first_present_arg(args, filter_spec.param_names)
        if raw_value is None:
            continue
        filtered_items = [
            item
            for item in filtered_items
            if value_matches_filter(filter_spec.accessor(item), raw_value)
        ]
    return filtered_items


def term_score(term: SearchTerm, normalized_value: str, weight: int) -> int:
    if not normalized_value or term.normalized not in normalized_value:
        return 0
    score = weight
    if normalized_value == term.normalized:
        score += 5
    elif re.search(rf"\b{re.escape(term.normalized)}\b", normalized_value):
        score += 3
    elif normalized_value.startswith(term.normalized):
        score += 1
    return score


def build_highlight_segments(text: str, terms: list[SearchTerm]) -> list[dict[str, Any]]:
    if not text or not terms:
        return [{"text": text, "match": False}]

    patterns = sorted({term.normalized for term in terms if term.normalized}, key=len, reverse=True)
    if not patterns:
        return [{"text": text, "match": False}]

    regex = re.compile("|".join(re.escape(pattern) for pattern in patterns), re.IGNORECASE)

    segments = []
    last_index = 0
    for match in regex.finditer(text):
        start, end = match.span()
        if start > last_index:
            segments.append({"text": text[last_index:start], "match": False})
        segments.append({"text": text[start:end], "match": True})
        last_index = end

    if last_index < len(text):
        segments.append({"text": text[last_index:], "match": False})

    if not segments:
        return [{"text": text, "match": False}]

    return segments


def build_search_meta(item: Any, terms: list[SearchTerm], search_fields: tuple[SearchField, ...]) -> dict[str, Any] | None:
    if not terms:
        return None

    normalized_fields = {
        field.name: normalize_text(field.accessor(item))
        for field in search_fields
    }

    total_score = 0
    matched_terms = []
    for term in terms:
        best_score = 0
        for field in search_fields:
            candidate_score = term_score(term, normalized_fields[field.name], field.weight)
            if field.name == "name" and candidate_score:
                candidate_score += 2
            best_score = max(best_score, candidate_score)

        if best_score == 0:
            return None

        total_score += best_score
        matched_terms.append(term.normalized)

    full_query = " ".join(term.normalized for term in terms)
    name_value = normalized_fields.get("name", "")
    if name_value and full_query:
        if name_value == full_query:
            total_score += 10
        elif full_query in name_value:
            total_score += 6

    highlights = {}
    for field in search_fields:
        raw_value = stringify_value(field.accessor(item))
        normalized_value = normalized_fields[field.name]
        if not raw_value or not any(term.normalized in normalized_value for term in terms):
            continue
        segments = build_highlight_segments(raw_value, terms)
        if any(segment["match"] for segment in segments):
            highlights[field.name] = segments

    return {
        "score": total_score,
        "matched_terms": matched_terms,
        "highlights": highlights,
    }


def sort_entries(entries: list[dict[str, Any]], sort_spec: SortSpec, sort_order: str) -> list[dict[str, Any]]:
    reverse = sort_order == "desc"

    populated_entries = []
    empty_entries = []
    for entry in entries:
        raw_value = sort_spec.accessor(entry["item"])
        normalized_value = coerce_sort_value(raw_value, sort_spec.value_type)
        if normalized_value is None or normalized_value == "":
            empty_entries.append(entry)
            continue
        populated_entries.append((normalized_value, entry))

    populated_entries.sort(key=lambda pair: pair[0], reverse=reverse)
    return [entry for _, entry in populated_entries] + empty_entries


def coerce_sort_value(value: Any, value_type: str) -> Any:
    if value is None:
        return None
    if value_type == "number":
        try:
            return float(value)
        except (TypeError, ValueError):
            return None
    return normalize_text(value)


def resolve_sort_key(raw_sort_by: str | None, config: ListQueryConfig) -> str | None:
    if not raw_sort_by:
        return None
    return config.sort_aliases.get(raw_sort_by.strip().casefold())


def paginate_entries(entries: list[dict[str, Any]], page: int, per_page: int) -> list[dict[str, Any]]:
    start_index = (page - 1) * per_page
    end_index = start_index + per_page
    return entries[start_index:end_index]


def build_list_payload(
    items: list[Any],
    args,
    config: ListQueryConfig,
    serializer: Callable[[Any], dict[str, Any]],
    default_per_page: int,
    max_per_page: int,
) -> dict[str, Any]:
    page = parse_page(args.get("page"))
    per_page = clamp_per_page(args.get("per_page"), default_per_page, max_per_page)
    filtered_items = apply_filters(items, args, config.filters)

    search_terms = parse_search_terms(args.get("search"))
    entries = []
    for item in filtered_items:
        search_meta = build_search_meta(item, search_terms, config.search_fields)
        if search_terms and search_meta is None:
            continue
        entries.append({"item": item, "search_meta": search_meta})

    sort_key = resolve_sort_key(args.get("sort_by"), config)
    sort_order = parse_sort_order(args.get("sort_order") or args.get("sort_dir"))

    if sort_key is not None:
        entries = sort_entries(entries, config.sort_specs[sort_key], sort_order)
    elif search_terms:
        entries.sort(
            key=lambda entry: (
                -(entry["search_meta"] or {}).get("score", 0),
                normalize_text(config.sort_specs[config.default_sort_by].accessor(entry["item"])),
            )
        )
    else:
        entries = sort_entries(entries, config.sort_specs[config.default_sort_by], "asc")

    paginated_entries = paginate_entries(entries, page, per_page)
    serialized_items = []
    for entry in paginated_entries:
        payload = serializer(entry["item"])
        if entry["search_meta"] is not None:
            payload["search_meta"] = entry["search_meta"]
        serialized_items.append(payload)

    return paginated_payload(serialized_items, page, per_page, len(entries))
