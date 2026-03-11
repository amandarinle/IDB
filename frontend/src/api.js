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