import { useEffect, useState } from "react";
import { Container, Row, Form, Pagination } from "react-bootstrap";
import HeritageCard from "../components/HeritageCard";
import { API_BASE } from "../api";

const PER_PAGE = 9;

function CulturesPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);

  const [search, setSearch] = useState("");
  const [filterRegion, setFilterRegion] = useState("");
  const [filterReligion, setFilterReligion] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");

  const [regionOptions, setRegionOptions] = useState([]);
  const [religionOptions, setReligionOptions] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/heritages?page=1&per_page=200`)
      .then((r) => r.json())
      .then((data) => {
        const items = data.items || [];
        setRegionOptions([...new Set(items.map((h) => h.region).filter(Boolean))].sort());
        setReligionOptions([...new Set(items.map((h) => h.primary_religion).filter(Boolean))].sort());
      });
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    params.set("page", page);
    params.set("per_page", PER_PAGE);
    if (search) params.set("search", search);
    if (filterRegion) params.set("region", filterRegion);
    if (filterReligion) params.set("religion", filterReligion);
    if (sortBy) params.set("sort_by", sortBy);
    if (sortOrder) params.set("sort_order", sortOrder);

    fetch(`${API_BASE}/heritages?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        setItems(data.items || []);
        setTotalItems(data.total_items || 0);
        setTotalPages(data.total_pages || 1);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [page, search, filterRegion, filterReligion, sortBy, sortOrder]);

  useEffect(() => { setPage(1); }, [search, filterRegion, filterReligion, sortBy, sortOrder]);

  return (
    <Container className="mt-4">
      <h2>Cultural Heritages</h2>
      <p className="text-muted">{totalItems} cultures</p>

      <Row className="mb-4 g-2">
        <Form.Group className="col-12 col-md-4">
          <Form.Control
            type="text"
            placeholder="Search cultures..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Form.Group>
        <Form.Group className="col-6 col-md-2">
          <Form.Select value={filterRegion} onChange={(e) => setFilterRegion(e.target.value)}>
            <option value="">All Regions</option>
            {regionOptions.map((r) => <option key={r} value={r}>{r}</option>)}
          </Form.Select>
        </Form.Group>
        <Form.Group className="col-6 col-md-2">
          <Form.Select value={filterReligion} onChange={(e) => setFilterReligion(e.target.value)}>
            <option value="">All Religions</option>
            {religionOptions.map((r) => <option key={r} value={r}>{r}</option>)}
          </Form.Select>
        </Form.Group>
        <Form.Group className="col-6 col-md-2">
          <Form.Select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="name">Name</option>
            <option value="region">Region</option>
            <option value="migration_period">Migration Period</option>
            <option value="primary_religion">Religion</option>
            <option value="num_restaurants">Restaurants</option>
          </Form.Select>
        </Form.Group>
        <Form.Group className="col-6 col-md-2">
          <Form.Select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </Form.Select>
        </Form.Group>
      </Row>

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : items.length === 0 ? (
        <p className="text-center text-muted">No cultures match your search.</p>
      ) : (
        <Row>
          {items.map((heritage) => (
            <HeritageCard key={heritage.id} item={heritage} searchMeta={heritage.search_meta} />
          ))}
        </Row>
      )}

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

export default CulturesPage;