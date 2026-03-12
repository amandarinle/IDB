import { useEffect, useState, useMemo } from "react";
import { Container, Row, Col, Card, Form, Pagination, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import { fetchRestaurants } from "../api";

const PER_PAGE = 9;

function RestaurantsPage() {
  const [allRestaurants, setAllRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalItems, setTotalItems] = useState(0);

  // Filter state
  const [filterCuisine, setFilterCuisine] = useState("");
  const [filterCity, setFilterCity] = useState("");

  // Sort state
  const [sortField, setSortField] = useState("name");
  const [sortDir, setSortDir] = useState("asc");

  // Pagination state
  const [page, setPage] = useState(1);

  useEffect(() => {
    // Fetch all items (large per_page) so we can filter/sort client-side
    fetchRestaurants(1, 200)
      .then((data) => {
        setAllRestaurants(data.items || []);
        setTotalItems(data.total_items || 0);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching restaurants:", err);
        setLoading(false);
      });
  }, []);

  // Unique filter options
  const cuisineOptions = useMemo(() => {
    const vals = [...new Set(allRestaurants.map((r) => r.cuisine_label).filter(Boolean))].sort();
    return vals;
  }, [allRestaurants]);

  const cityOptions = useMemo(() => {
    const vals = [...new Set(allRestaurants.map((r) => r.city).filter(Boolean))].sort();
    return vals;
  }, [allRestaurants]);

  // Filtered + sorted list
  const filtered = useMemo(() => {
    let list = [...allRestaurants];
    if (filterCuisine) list = list.filter((r) => r.cuisine_label === filterCuisine);
    if (filterCity) list = list.filter((r) => r.city === filterCity);

    list.sort((a, b) => {
      let aVal = a[sortField] ?? "";
      let bVal = b[sortField] ?? "";
      if (typeof aVal === "string") aVal = aVal.toLowerCase();
      if (typeof bVal === "string") bVal = bVal.toLowerCase();
      if (aVal < bVal) return sortDir === "asc" ? -1 : 1;
      if (aVal > bVal) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    return list;
  }, [allRestaurants, filterCuisine, filterCity, sortField, sortDir]);

  // Reset to page 1 when filters/sort change
  useEffect(() => { setPage(1); }, [filterCuisine, filterCity, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const pageItems = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  };

  const SortArrow = ({ field }) => {
    if (sortField !== field) return <span className="text-muted ms-1">↕</span>;
    return <span className="ms-1">{sortDir === "asc" ? "↑" : "↓"}</span>;
  };

  return (
    <Container className="mt-5">
      <h1 className="text-center mb-2">Restaurants</h1>
      <p className="text-center text-muted mb-4">
        Showing {filtered.length} of {totalItems} restaurants
        {(filterCuisine || filterCity) && " (filtered)"}
        {" — "}Page {page} of {totalPages}
      </p>

      {/* Filters + Sort Controls */}
      <Row className="mb-4 g-2 align-items-end">
        <Col xs={12} md={3}>
          <Form.Label className="fw-semibold">Filter by Cuisine</Form.Label>
          <Form.Select value={filterCuisine} onChange={(e) => setFilterCuisine(e.target.value)}>
            <option value="">All Cuisines</option>
            {cuisineOptions.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </Form.Select>
        </Col>
        <Col xs={12} md={3}>
          <Form.Label className="fw-semibold">Filter by City</Form.Label>
          <Form.Select value={filterCity} onChange={(e) => setFilterCity(e.target.value)}>
            <option value="">All Cities</option>
            {cityOptions.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </Form.Select>
        </Col>
        <Col xs={12} md={4}>
          <Form.Label className="fw-semibold">Sort by</Form.Label>
          <div className="d-flex gap-2 flex-wrap">
            {[
              { field: "name", label: "Name" },
              { field: "cuisine_label", label: "Cuisine" },
              { field: "city", label: "City" },
              { field: "year_founded", label: "Year" },
              { field: "heritage_summary", label: "Heritage" },
            ].map(({ field, label }) => (
              <button
                key={field}
                onClick={() => handleSort(field)}
                className={`btn btn-sm ${sortField === field ? "btn-primary" : "btn-outline-secondary"}`}
              >
                {label}<SortArrow field={field} />
              </button>
            ))}
          </div>
        </Col>
        <Col xs={12} md={2}>
          {(filterCuisine || filterCity) && (
            <button
              className="btn btn-sm btn-outline-danger mt-3"
              onClick={() => { setFilterCuisine(""); setFilterCity(""); }}
            >
              Clear Filters
            </button>
          )}
        </Col>
      </Row>

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : pageItems.length === 0 ? (
        <p className="text-center text-muted">No restaurants match your filters.</p>
      ) : (
        <Row>
          {pageItems.map((restaurant) => (
            <Col xs={12} md={6} lg={4} className="mb-4" key={restaurant.id}>
              <Card className="h-100">
                <Card.Img
                  variant="top"
                  src={restaurant.image_url || "/Photos/restaurant1.png"}
                  alt={restaurant.name}
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <Card.Body>
                  <Card.Title>{restaurant.name}</Card.Title>
                  <Card.Text><strong>Cuisine:</strong> {restaurant.cuisine_label || "N/A"}</Card.Text>
                  <Card.Text><strong>City:</strong> {restaurant.city}, {restaurant.state}</Card.Text>
                  <Card.Text><strong>Year Founded:</strong> {restaurant.year_founded || "N/A"}</Card.Text>
                  <Card.Text><strong>Heritage:</strong> {restaurant.heritage_summary || "N/A"}</Card.Text>
                  <Link to={`/restaurants/${restaurant.id}`} className="btn btn-primary">
                    Learn More
                  </Link>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="d-flex justify-content-center mt-4">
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