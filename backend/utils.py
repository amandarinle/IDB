import math
import re


def slugify(value: str) -> str:
    sanitized = re.sub(r"[^a-zA-Z0-9\s-]", "", value or "").strip().lower()
    collapsed = re.sub(r"[\s_-]+", "-", sanitized)
    return collapsed.strip("-") or "item"


def clamp_per_page(raw_value, default_value: int, max_value: int) -> int:
    try:
        parsed = int(raw_value)
    except (TypeError, ValueError):
        return default_value
    return max(1, min(parsed, max_value))


def parse_page(raw_value) -> int:
    try:
        parsed = int(raw_value)
    except (TypeError, ValueError):
        return 1
    return max(1, parsed)


def paginated_payload(items, page: int, per_page: int, total_items: int) -> dict:
    total_pages = max(1, math.ceil(total_items / per_page)) if total_items else 1
    return {
        "items": items,
        "page": page,
        "per_page": per_page,
        "total_items": total_items,
        "total_pages": total_pages,
    }
