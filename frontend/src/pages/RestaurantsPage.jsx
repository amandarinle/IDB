import { useEffect, useState } from "react";
import { Container, Row, Form, Pagination } from "react-bootstrap";
import RestaurantCard from "../components/RestaurantCard";
import { API_BASE } from "../api";

const PER_PAGE = 9;

function RestaurantsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);

  // Filter + sort + search state
  const [search, setSearch] = useState("");
  const [filterCuisine, setFilterCuisine] = useState("");
  const [filterCity, setFilterCity] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");

  // For populating filter dropdowns
  const [cuisineOptions, setCuisineOptions] = useState([]);
  const [cityOptions, setCityOptions] = useState([]);

  // Fetch filter options once on mount
  useEffect(() => {
    fetch(`${API_BASE}/restaurants?page=1&per_page=200`)
      .then((r) => r.json())
      .then((data) => {
        const items = data.items || [];
        setCuisineOptions([...new Set(items.map((r) => r.cuisine_label).filter(Boolean))].sort());
        setCityOptions([...new Set(items.map((r) => r.city).filter(Boolean))].sort());
      });
  }, []);

  // Fetch from backend whenever filters/sort/search/page change
  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    params.set("page", page);
    params.set("per_page", PER_PAGE);
    if (search) params.set("search", search);
    if (filterCuisine) params.set("cuisine", filterCuisine);
    if (filterCity) params.set("city", filterCity);
    if (sortBy) params.set("sort_by", sortBy);
    if (sortOrder) params.set("sort_order", sortOrder);

    fetch(`${API_BASE}/restaurants?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        setItems(data.items || []);
        setTotalItems(data.total_items || 0);
        setTotalPages(data.total_pages || 1);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [page, search, filterCuisine, filterCity, sortBy, sortOrder]);

  // Reset to page 1 when filters change
  useEffect(() => { setPage(1); }, [search, filterCuisine, filterCity, sortBy, sortOrder]);

  return (
    <Container className="mt-4">
      <h2>Restaurants</h2>
      <p className="text-muted">{totalItems} restaurants</p>

      {/* Search + Filter + Sort controls */}
      <Row className="mb-4 g-2">
        <Form.Group className="col-12 col-md-4">
          <Form.Control
            type="text"
            placeholder="Search restaurants..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Form.Group>
        <Form.Group className="col-6 col-md-2">
          <Form.Select value={filterCuisine} onChange={(e) => setFilterCuisine(e.target.value)}>
            <option value="">All Cuisines</option>
            {cuisineOptions.map((c) => <option key={c} value={c}>{c}</option>)}
          </Form.Select>
        </Form.Group>
        <Form.Group className="col-6 col-md-2">
          <Form.Select value={filterCity} onChange={(e) => setFilterCity(e.target.value)}>
            <option value="">All Cities</option>
            {cityOptions.map((c) => <option key={c} value={c}>{c}</option>)}
          </Form.Select>
        </Form.Group>
        <Form.Group className="col-6 col-md-2">
          <Form.Select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="name">Name</option>
            <option value="city">City</option>
            <option value="year_founded">Year Founded</option>
            <option value="cuisine_label">Cuisine</option>
            <option value="heritage_summary">Heritage</option>
          </Form.Select>
        </Form.Group>
        <Form.Group className="col-6 col-md-2">
          <Form.Select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </Form.Select>
        </Form.Group>
      </Row>

      {/* Cards */}
      {loading ? (
        <p className="text-center">Loading...</p>
      ) : items.length === 0 ? (
        <p className="text-center text-muted">No restaurants match your search.</p>
      ) : (
        <Row>
          {items.map((restaurant) => (
            <RestaurantCard key={restaurant.id} item={restaurant} searchMeta={restaurant.search_meta} />
          ))}
        </Row>
      )}

      {/* Pagination */}
      <p className="text-center text-muted">Page {page} of {totalPages}</p>
      {totalPages > 1 && (
        <div className="d-flex justify-content-center mt-2">
          <Pagination>
            <Pagination.First onClick={() => setPage(1)} disabled={page === 1} />
            <Pagination.Prev onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} />
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 2)
              .reduce((acc, p, idx, arr) => {
                if (idx > 0 && arr[idx - 1] !== p - 1) acc.push("ellipsis-" + p);
                acc.push(p);
                return acc;
              }, [])
              .map((p) =>
                typeof p === "string" ? (
                  <Pagination.Ellipsis key={p} disabled />
                ) : (
                  <Pagination.Item key={p} active={p === page} onClick={() => setPage(p)}>
                    {p}
                  </Pagination.Item>
                )
              )}
            <Pagination.Next onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} />
            <Pagination.Last onClick={() => setPage(totalPages)} disabled={page === totalPages} />
          </Pagination>
        </div>
      )}
    </Container>
  );
}

export default RestaurantsPage;