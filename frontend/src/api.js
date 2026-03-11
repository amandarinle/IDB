const API_BASE = "http://127.0.0.1:5001/api";

export async function fetchRestaurants() {
  const response = await fetch(`${API_BASE}/restaurants`);
  return response.json();
}

export async function fetchRestaurantById(id) {
  const response = await fetch(`${API_BASE}/restaurants/${id}`);
  return response.json();
}

export async function fetchCultures() {
  const response = await fetch(`${API_BASE}/heritages`);
  return response.json();
}

export async function fetchCultureById(id) {
  const response = await fetch(`${API_BASE}/heritages/${id}`);
  return response.json();
}

export async function fetchDishes() {
  const response = await fetch(`${API_BASE}/dishes`);
  return response.json();
}

export async function fetchDishById(id) {
  const response = await fetch(`${API_BASE}/dishes/${id}`);
  return response.json();
}

// REST Countries
export async function fetchCountryByName(name) {
  const response = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(name)}?fullText=true`);
  if (!response.ok) throw new Error("Failed to fetch country data");
  const data = await response.json();
  return data[0];
}

// MediaWiki summary
export async function fetchWikipediaSummary(title) {
  const response = await fetch(
    `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`
  );
  if (!response.ok) throw new Error("Failed to fetch Wikipedia summary");
  return response.json();
}

// TheMealDB
export async function fetchMealByName(name) {
  const response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(name)}`
  );
  if (!response.ok) throw new Error("Failed to fetch meal data");
  const data = await response.json();
  return data.meals ? data.meals[0] : null;
}