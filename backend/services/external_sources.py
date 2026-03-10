import hashlib
import json
from pathlib import Path
from urllib.parse import quote

import requests


class BaseClient:
    def __init__(self, timeout_seconds: int = 10, cache_dir: str | None = None, cache_enabled: bool = True):
        self.timeout_seconds = timeout_seconds
        self.cache_dir = Path(cache_dir) if cache_dir else None
        self.cache_enabled = cache_enabled and self.cache_dir is not None
        self.session = requests.Session()
        if self.cache_enabled:
            self.cache_dir.mkdir(parents=True, exist_ok=True)

    def _cache_path(self, url: str, params=None):
        if not self.cache_enabled:
            return None
        serialized = json.dumps({"url": url, "params": params or {}}, sort_keys=True)
        digest = hashlib.sha1(serialized.encode("utf-8")).hexdigest()
        return self.cache_dir / f"{digest}.json"

    def get_json(self, url: str, headers=None, params=None):
        cache_path = self._cache_path(url, params=params)
        if cache_path and cache_path.exists():
            return json.loads(cache_path.read_text())

        response = self.session.get(url, headers=headers, params=params, timeout=self.timeout_seconds)
        response.raise_for_status()
        payload = response.json()
        if cache_path:
            cache_path.write_text(json.dumps(payload))
        return payload


class YelpClient(BaseClient):
    BASE_URL = "https://api.yelp.com/v3"

    def __init__(self, api_key: str, timeout_seconds: int = 10, cache_dir: str | None = None, cache_enabled: bool = True):
        super().__init__(timeout_seconds=timeout_seconds, cache_dir=cache_dir, cache_enabled=cache_enabled)
        self.api_key = api_key

    @property
    def enabled(self) -> bool:
        return bool(self.api_key)

    def search_restaurants(self, cuisine: str, metro: str, limit: int = 5):
        if not self.enabled:
            return []

        headers = {"Authorization": f"Bearer {self.api_key}"}
        params = {
            "term": f"{cuisine} restaurant",
            "location": f"{metro}, Texas",
            "categories": "restaurants",
            "limit": limit,
            "sort_by": "rating",
        }

        try:
            payload = self.get_json(
                f"{self.BASE_URL}/businesses/search",
                headers=headers,
                params=params,
            )
        except requests.RequestException:
            return []

        return payload.get("businesses", [])


class RestCountriesClient(BaseClient):
    BASE_URL = "https://restcountries.com/v3.1/name"

    def fetch_country(self, country_name: str):
        try:
            payload = self.get_json(
                f"{self.BASE_URL}/{quote(country_name)}",
                params={"fullText": "true"},
            )
        except requests.RequestException:
            return None
        if not isinstance(payload, list) or not payload:
            return None
        return payload[0]


class MediaWikiClient(BaseClient):
    BASE_URL = "https://en.wikipedia.org/api/rest_v1/page/summary"

    def fetch_summary(self, title: str):
        try:
            payload = self.get_json(f"{self.BASE_URL}/{quote(title)}")
        except requests.RequestException:
            return None
        return payload


class MealDbClient(BaseClient):
    BASE_URL = "https://www.themealdb.com/api/json/v1/1"

    def fetch_area_meals(self, area_name: str, limit: int = 4):
        if not area_name:
            return []
        try:
            payload = self.get_json(f"{self.BASE_URL}/filter.php", params={"a": area_name})
        except requests.RequestException:
            return []
        meals = payload.get("meals") or []
        return meals[:limit]

    def lookup_meal(self, meal_id: str):
        try:
            payload = self.get_json(f"{self.BASE_URL}/lookup.php", params={"i": meal_id})
        except requests.RequestException:
            return None
        meals = payload.get("meals") or []
        return meals[0] if meals else None
