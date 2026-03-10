const API_BASE = "http://localhost:5000/api";

export async function fetchRestaurants() {
  const response = await fetch(`${API_BASE}/restaurants`);
  return response.json();
}

export async function fetchRestaurantById(id) {
  const response = await fetch(`${API_BASE}/restaurants/${id}`);
  return response.json();
}

export async function fetchCultures(page = 1, sort = "name", order = "asc") {
  const response = await fetch(
    `${API_BASE}/heritage?page=${page}&sort=${sort}&order=${order}`
  );
  return response.json();
}

export async function fetchCultureById(id) {
  const response = await fetch(`${API_BASE}/heritage/${id}`);
  return response.json();
}

export async function fetchDishes(page = 1, sort = "name", order = "asc") {
  const response = await fetch(
    `${API_BASE}/dishes?page=${page}&sort=${sort}&order=${order}`
  );
  return response.json();
}

export async function fetchDishById(id) {
  const response = await fetch(`${API_BASE}/dishes/${id}`);
  return response.json();
}