import { useEffect, useState, useMemo } from "react";
import { Container, Row, Col, Card, Form, Pagination } from "react-bootstrap";
import { Link } from "react-router-dom";
import { fetchCultures } from "../api";

const PER_PAGE = 9;

function CulturesPage() {
  const [allCultures, setAllCultures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalItems, setTotalItems] = useState(0);

  // Filter state
  const [filterRegion, setFilterRegion] = useState("");
  const [filterReligion, setFilterReligion] = useState("");

  // Sort state
  const [sortField, setSortField] = useState("name");
  const [sortDir, setSortDir] = useState("asc");

  // Pagination
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchCultures(1, 200)
      .then((data) => {
        setAllCultures(data.items || []);
        setTotalItems(data.total_items || 0);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching cultures:", err);
        setLoading(false);
      });
  }, []);

  const regionOptions = useMemo(() => {
    return [...new Set(allCultures.map((c) => c.region).filter(Boolean))].sort();
  }, [allCultures]);

  const religionOptions = useMemo(() => {
    return [...new Set(allCultures.map((c) => c.primary_religion).filter(Boolean))].sort();
  }, [allCultures]);

  const filtered = useMemo(() => {
    let list = [...allCultures];
    if (filterRegion) list = list.filter((c) => c.region === filterRegion);
    if (filterReligion) list = list.filter((c) => c.primary_religion === filterReligion);

    list.sort((a, b) => {
      let aVal = a[sortField] ?? "";
      let bVal = b[sortField] ?? "";
      // num_restaurants is numeric
      if (sortField === "num_restaurants") {
        aVal = Number(aVal) || 0;
        bVal = Number(bVal) || 0;
        return sortDir === "asc" ? aVal - bVal : bVal - aVal;
      }
      if (typeof aVal === "string") aVal = aVal.toLowerCase();
      if (typeof bVal === "string") bVal = bVal.toLowerCase();
      if (aVal < bVal) return sortDir === "asc" ? -1 : 1;
      if (aVal > bVal) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    return list;
  }, [allCultures, filterRegion, filterReligion, sortField, sortDir]);

  useEffect(() => { setPage(1); }, [filterRegion, filterReligion, sortField, sortDir]);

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
      <h1 className="text-center mb-2">Cultural Heritage in Texas Cuisine</h1>
      <p className="text-center text-muted mb-4">
        Showing {filtered.length} of {totalItems} cultures
        {(filterRegion || filterReligion) && " (filtered)"}
        {" — "}Page {page} of {totalPages}
      </p>

      {/* Filters + Sort Controls */}
      <Row className="mb-4 g-2 align-items-end">
        <Col xs={12} md={3}>
          <Form.Label className="fw-semibold">Filter by Region</Form.Label>
          <Form.Select value={filterRegion} onChange={(e) => setFilterRegion(e.target.value)}>
            <option value="">All Regions</option>
            {regionOptions.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </Form.Select>
        </Col>
        <Col xs={12} md={3}>
          <Form.Label className="fw-semibold">Filter by Religion</Form.Label>
          <Form.Select value={filterReligion} onChange={(e) => setFilterReligion(e.target.value)}>
            <option value="">All Religions</option>
            {religionOptions.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </Form.Select>
        </Col>
        <Col xs={12} md={4}>
          <Form.Label className="fw-semibold">Sort by</Form.Label>
          <div className="d-flex gap-2 flex-wrap">
            {[
              { field: "name", label: "Name" },
              { field: "region", label: "Region" },
              { field: "migration_period", label: "Migration" },
              { field: "primary_religion", label: "Religion" },
              { field: "num_restaurants", label: "Restaurants" },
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
          {(filterRegion || filterReligion) && (
            <button
              className="btn btn-sm btn-outline-danger mt-3"
              onClick={() => { setFilterRegion(""); setFilterReligion(""); }}
            >
              Clear Filters
            </button>
          )}
        </Col>
      </Row>

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : pageItems.length === 0 ? (
        <p className="text-center text-muted">No cultures match your filters.</p>
      ) : (
        <Row>
          {pageItems.map((culture) => (
            <Col xs={12} md={6} lg={4} className="mb-4" key={culture.id}>
              <Card className="h-100">
                <Card.Img
                  variant="top"
                  src={culture.flag_image_url || "/Photos/Flag_of_Mexico.jpg"}
                  alt={culture.name}
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <Card.Body>
                  <Card.Title>{culture.name}</Card.Title>
                  <Card.Text><strong>Country:</strong> {culture.country_name}</Card.Text>
                  <Card.Text><strong>Region:</strong> {culture.region}</Card.Text>
                  <Card.Text><strong>Migration Year:</strong> {culture.migration_period}</Card.Text>
                  <Card.Text><strong>Primary Religion:</strong> {culture.primary_religion}</Card.Text>
                  <Card.Text><strong>Restaurants:</strong> {culture.num_restaurants}</Card.Text>
                  <Link to={`/cultures/${culture.id}`} className="btn btn-primary">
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

export default CulturesPage;