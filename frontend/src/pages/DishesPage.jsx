import { useEffect, useState, useMemo } from "react";
import { Container, Row, Col, Card, Form, Pagination } from "react-bootstrap";
import { Link } from "react-router-dom";
import { fetchDishes } from "../api";

const PER_PAGE = 9;

function DishesPage() {
  const [allDishes, setAllDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalItems, setTotalItems] = useState(0);

  // Filter state
  const [filterCuisine, setFilterCuisine] = useState("");
  const [filterType, setFilterType] = useState("");

  // Sort state
  const [sortField, setSortField] = useState("name");
  const [sortDir, setSortDir] = useState("asc");

  // Pagination
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchDishes(1, 200)
      .then((data) => {
        setAllDishes(data.items || []);
        setTotalItems(data.total_items || 0);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching dishes:", err);
        setLoading(false);
      });
  }, []);

  const cuisineOptions = useMemo(() => {
    return [...new Set(allDishes.map((d) => d.cuisine).filter(Boolean))].sort();
  }, [allDishes]);

  const typeOptions = useMemo(() => {
    return [...new Set(allDishes.map((d) => d.dish_type).filter(Boolean))].sort();
  }, [allDishes]);

  const filtered = useMemo(() => {
    let list = [...allDishes];
    if (filterCuisine) list = list.filter((d) => d.cuisine === filterCuisine);
    if (filterType) list = list.filter((d) => d.dish_type === filterType);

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
  }, [allDishes, filterCuisine, filterType, sortField, sortDir]);

  useEffect(() => { setPage(1); }, [filterCuisine, filterType, sortField, sortDir]);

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
      <h1 className="text-center mb-2">Signature Dishes</h1>
      <p className="text-center text-muted mb-4">
        Showing {filtered.length} of {totalItems} dishes
        {(filterCuisine || filterType) && " (filtered)"}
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
          <Form.Label className="fw-semibold">Filter by Type</Form.Label>
          <Form.Select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="">All Types</option>
            {typeOptions.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </Form.Select>
        </Col>
        <Col xs={12} md={4}>
          <Form.Label className="fw-semibold">Sort by</Form.Label>
          <div className="d-flex gap-2 flex-wrap">
            {[
              { field: "name", label: "Name" },
              { field: "cuisine", label: "Cuisine" },
              { field: "dish_type", label: "Type" },
              { field: "significance", label: "Significance" },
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
          {(filterCuisine || filterType) && (
            <button
              className="btn btn-sm btn-outline-danger mt-3"
              onClick={() => { setFilterCuisine(""); setFilterType(""); }}
            >
              Clear Filters
            </button>
          )}
        </Col>
      </Row>

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : pageItems.length === 0 ? (
        <p className="text-center text-muted">No dishes match your filters.</p>
      ) : (
        <Row>
          {pageItems.map((dish) => (
            <Col xs={12} md={6} lg={4} className="mb-4" key={dish.id}>
              <Card className="h-100">
                <Card.Img
                  variant="top"
                  src={(dish.image_urls && dish.image_urls[0]) || "/Photos/chilaquiles.jpg"}
                  alt={dish.name}
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <Card.Body>
                  <Card.Title>{dish.name}</Card.Title>
                  <Card.Text><strong>Cuisine:</strong> {dish.cuisine}</Card.Text>
                  <Card.Text><strong>Ingredients:</strong> {(dish.ingredients || []).join(", ")}</Card.Text>
                  <Card.Text><strong>Type:</strong> {dish.dish_type}</Card.Text>
                  {dish.allergy_concerns && (
                    <Card.Text className="text-danger"><strong>Allergy Concerns:</strong> {dish.allergy_concerns}</Card.Text>
                  )}
                  <Card.Text><strong>Significance:</strong> {dish.significance}</Card.Text>
                  <Link to={`/dishes/${dish.id}`} className="btn btn-primary">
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

export default DishesPage;