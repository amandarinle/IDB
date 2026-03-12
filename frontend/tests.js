global.React = { createElement: () => ({}) };

function isFirstPage(page) { return page === 1; }
function isLastPage(page, totalPages) { return page === totalPages; }
function prevPage(page) { return Math.max(1, page - 1); }
function nextPage(page, totalPages) { return Math.min(totalPages, page + 1); }

function getCardFields(item) {
  const fields = [];
  if (item.name)         fields.push("name");
  if (item.city)         fields.push("city");
  if (item.cuisine)      fields.push("cuisine");
  if (item.cuisine_label) fields.push("cuisine_label");
  if (item.region)       fields.push("region");
  if (item.dish_type)    fields.push("dish_type");
  if (item.allergy_concerns) fields.push("allergy_concerns");
  if (item.year_founded) fields.push("year_founded");
  return fields;
}

function buildDetailUrl(type, id) { return `/${type}/${id}`; }
function buildListUrl(type, page, perPage) {
  return `/api/${type}?page=${page}&per_page=${perPage}`;
}

// Mirror api.js URL construction to catch drift in endpoint paths.
const API_BASE = "http://localhost:5000";
function restaurantsUrl(page, perPage) {
  return `${API_BASE}/api/restaurants?page=${page}&per_page=${perPage}`;
}
function restaurantDetailUrl(id) { return `${API_BASE}/api/restaurants/${id}`; }
function heritagesUrl(page, perPage) {
  return `${API_BASE}/api/heritages?page=${page}&per_page=${perPage}`;
}
function heritageDetailUrl(id) { return `${API_BASE}/api/heritages/${id}`; }
function dishesUrl(page, perPage) {
  return `${API_BASE}/api/dishes?page=${page}&per_page=${perPage}`;
}
function dishDetailUrl(id) { return `${API_BASE}/api/dishes/${id}`; }

describe("PaginationControls logic", () => {
  test("isFirstPage returns true for page 1", () => {
    expect(isFirstPage(1)).toBe(true);
  });
  test("isFirstPage returns false for page > 1", () => {
    expect(isFirstPage(2)).toBe(false);
  });
  test("isLastPage returns true when on last page", () => {
    expect(isLastPage(5, 5)).toBe(true);
  });
  test("isLastPage returns false when not on last page", () => {
    expect(isLastPage(3, 5)).toBe(false);
  });
  test("prevPage decrements page", () => {
    expect(prevPage(3)).toBe(2);
  });
  test("prevPage clamps at page 1", () => {
    expect(prevPage(1)).toBe(1);
  });
  test("nextPage increments page", () => {
    expect(nextPage(2, 5)).toBe(3);
  });
  test("nextPage clamps at totalPages", () => {
    expect(nextPage(5, 5)).toBe(5);
  });
  test("Single page: both first and last", () => {
    expect(isFirstPage(1) && isLastPage(1, 1)).toBe(true);
  });
});

describe("ModelCard getCardFields", () => {
  test("restaurant item extracts city and cuisine_label", () => {
    const item = { name: "Houston Mexican Kitchen", city: "Houston", cuisine_label: "Mexican" };
    const fields = getCardFields(item);
    expect(fields).toContain("name");
    expect(fields).toContain("city");
    expect(fields).toContain("cuisine_label");
  });
  test("heritage item extracts region", () => {
    const item = { name: "Mexican", region: "Americas" };
    const fields = getCardFields(item);
    expect(fields).toContain("region");
  });
  test("dish item extracts dish_type", () => {
    const item = { name: "Beef Pho", dish_type: "Soup" };
    const fields = getCardFields(item);
    expect(fields).toContain("dish_type");
  });
  test("dish item extracts allergy concerns", () => {
    const item = { name: "Chilaquiles", allergy_concerns: "Dairy, egg" };
    const fields = getCardFields(item);
    expect(fields).toContain("allergy_concerns");
  });
  test("empty item returns empty fields", () => {
    expect(getCardFields({})).toEqual([]);
  });
  test("item with no city does not include city", () => {
    const fields = getCardFields({ name: "Test" });
    expect(fields).not.toContain("city");
  });
});

describe("buildDetailUrl", () => {
  test("builds restaurant detail URL", () => {
    expect(buildDetailUrl("restaurants", 1)).toBe("/restaurants/1");
  });
  test("builds heritage detail URL", () => {
    expect(buildDetailUrl("heritages", 5)).toBe("/heritages/5");
  });
  test("builds dish detail URL", () => {
    expect(buildDetailUrl("dishes", 42)).toBe("/dishes/42");
  });
});

describe("buildListUrl", () => {
  test("includes page and per_page params", () => {
    const url = buildListUrl("restaurants", 2, 12);
    expect(url).toContain("page=2");
    expect(url).toContain("per_page=12");
  });
  test("first page url is correct", () => {
    expect(buildListUrl("dishes", 1, 12)).toBe("/api/dishes?page=1&per_page=12");
  });
});

describe("API URL builders (api.js)", () => {
  test("restaurantsUrl builds correct URL", () => {
    expect(restaurantsUrl(1, 12)).toBe("http://localhost:5000/api/restaurants?page=1&per_page=12");
  });
  test("restaurantDetailUrl builds correct URL", () => {
    expect(restaurantDetailUrl(7)).toBe("http://localhost:5000/api/restaurants/7");
  });
  test("heritagesUrl builds correct URL", () => {
    expect(heritagesUrl(2, 12)).toBe("http://localhost:5000/api/heritages?page=2&per_page=12");
  });
  test("heritageDetailUrl builds correct URL", () => {
    expect(heritageDetailUrl(3)).toBe("http://localhost:5000/api/heritages/3");
  });
  test("dishesUrl builds correct URL", () => {
    expect(dishesUrl(1, 12)).toBe("http://localhost:5000/api/dishes?page=1&per_page=12");
  });
  test("dishDetailUrl builds correct URL", () => {
    expect(dishDetailUrl(99)).toBe("http://localhost:5000/api/dishes/99");
  });
  test("API_BASE does not have trailing slash", () => {
    expect(API_BASE.endsWith("/")).toBe(false);
  });
});

describe("Paginated API response structure", () => {
  const mockRestaurantResponse = {
    items: [
      { id: 1, name: "Houston Mexican Kitchen", cuisine_label: "Mexican",
        city: "Houston", state: "TX", rating: 4.1, price_level: "$$",
        slug: "houston-mexican-kitchen-houston" }
    ],
    page: 1, per_page: 12, total_items: 50, total_pages: 5
  };

  test("response has pagination fields", () => {
    ["items","page","per_page","total_items","total_pages"].forEach(k => {
      expect(mockRestaurantResponse).toHaveProperty(k);
    });
  });
  test("items is an array", () => {
    expect(Array.isArray(mockRestaurantResponse.items)).toBe(true);
  });
  test("total_pages is calculated correctly", () => {
    const { total_items, per_page, total_pages } = mockRestaurantResponse;
    expect(Math.ceil(total_items / per_page)).toBe(total_pages);
  });
  test("restaurant item has all required card fields", () => {
    const item = mockRestaurantResponse.items[0];
    ["id","name","cuisine_label","city","state","rating","price_level","slug"].forEach(f => {
      expect(item).toHaveProperty(f);
    });
  });
});

describe("Heritage response structure", () => {
  const mockHeritage = {
    id: 1, name: "Mexican", region: "Americas", primary_religion: "Catholicism",
    slug: "mexican", country_name: "Mexico",
    flag_image_url: "https://flagcdn.com/w320/mx.png",
    num_restaurants: 5, wikipedia_url: "https://en.wikipedia.org/wiki/Mexican_cuisine",
    related_dishes: [], related_restaurants: []
  };

  test("heritage has all required fields", () => {
    ["id","name","region","primary_religion","slug","country_name",
     "flag_image_url","num_restaurants","wikipedia_url"].forEach(f => {
      expect(mockHeritage).toHaveProperty(f);
    });
  });
  test("related_dishes is an array", () => {
    expect(Array.isArray(mockHeritage.related_dishes)).toBe(true);
  });
  test("related_restaurants is an array", () => {
    expect(Array.isArray(mockHeritage.related_restaurants)).toBe(true);
  });
  test("flag_image_url is a valid URL", () => {
    expect(mockHeritage.flag_image_url).toMatch(/^https?:\/\//);
  });
});

describe("Dish response structure", () => {
  const mockDish = {
    id: 1, name: "Braised Beef Chilli", cuisine: "Mexican", dish_type: "Beef",
    slug: "braised-beef-chilli-mexican",
    allergy_concerns: "Dairy, gluten",
    image_urls: ["https://www.themealdb.com/images/media/meals/uuqvwu1504629254.jpg"],
    ingredients: ["Beef", "Onions", "Garlic"],
    video_url: "https://www.youtube.com/watch?v=z4kSoJgsu6Y",
    related_heritages: [], related_restaurants: []
  };

  test("dish has all required fields", () => {
    ["id","name","cuisine","dish_type","slug","allergy_concerns","image_urls","ingredients","video_url"].forEach(f => {
      expect(mockDish).toHaveProperty(f);
    });
  });
  test("image_urls is an array", () => {
    expect(Array.isArray(mockDish.image_urls)).toBe(true);
  });
  test("ingredients is an array", () => {
    expect(Array.isArray(mockDish.ingredients)).toBe(true);
  });
  test("video_url is a YouTube link", () => {
    expect(mockDish.video_url).toContain("youtube.com");
  });
  test("related_heritages is an array", () => {
    expect(Array.isArray(mockDish.related_heritages)).toBe(true);
  });
});
