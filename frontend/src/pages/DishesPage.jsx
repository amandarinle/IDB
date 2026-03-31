import { useEffect, useState } from "react";
import { Container, Row, Form, Pagination } from "react-bootstrap";
import DishCard from "../components/DishCard";
import { API_BASE } from "../api";

const PER_PAGE = 9;

function DishesPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);

  const [search, setSearch] = useState("");
  const [filterCuisine, setFilterCuisine] = useState("");
  const [filterType, setFilterType] = useState("");
  const [filterIngredient, setFilterIngredient] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");

  const [cuisineOptions, setCuisineOptions] = useState([]);
  const [typeOptions, setTypeOptions] = useState([]);
  const [ingredientOptions, setIngredientOptions] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/dishes?page=1&per_page=200`)
      .then((r) => r.json())
      .then((data) => {
        const items = data.items || [];
        setCuisineOptions([...new Set(items.map((d) => d.cuisine).filter(Boolean))].sort());
        setTypeOptions([...new Set(items.map((d) => d.dish_type).filter(Boolean))].sort());
        setIngredientOptions(
          [...new Set(items.flatMap((d) => d.ingredients || []).filter(Boolean))].sort()
        );
      });
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    params.set("page", page);
    params.set("per_page", PER_PAGE);
    if (search) params.set("search", search);
    if (filterCuisine) params.set("cuisine", filterCuisine);
    if (filterType) params.set("type", filterType);
    if (filterIngredient) params.set("ingredient", filterIngredient);
    if (sortBy) params.set("sort_by", sortBy);
    if (sortOrder) params.set("sort_order", sortOrder);

    fetch(`${API_BASE}/dishes?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        setItems(data.items || []);
        setTotalItems(data.total_items || 0);
        setTotalPages(data.total_pages || 1);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [page, search, filterCuisine, filterType, filterIngredient, sortBy, sortOrder]);

  useEffect(() => {
    setPage(1);
  }, [search, filterCuisine, filterType, filterIngredient, sortBy, sortOrder]);

  return (
    <Container className="mt-4">
      <h2>Dishes</h2>
      <p className="text-muted">{totalItems} dishes</p>

      <Row className="mb-4 g-2">
        <Form.Group className="col-12 col-md-3">
          <Form.Control
            type="text"
            placeholder="Search dishes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="col-6 col-md-2">
          <Form.Select value={filterCuisine} onChange={(e) => setFilterCuisine(e.target.value)}>
            <option value="">All Cuisines</option>
            {cuisineOptions.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </Form.Select>
        </Form.Group>

        <Form.Group className="col-6 col-md-2">
          <Form.Select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="">All Types</option>
            {typeOptions.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </Form.Select>
        </Form.Group>

        <Form.Group className="col-6 col-md-2">
          <Form.Select value={filterIngredient} onChange={(e) => setFilterIngredient(e.target.value)}>
            <option value="">All Ingredients</option>
            {ingredientOptions.map((ing) => (
              <option key={ing} value={ing}>{ing}</option>
            ))}
          </Form.Select>
        </Form.Group>

        <Form.Group className="col-6 col-md-1">
          <Form.Select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="name">Name</option>
            <option value="cuisine">Cuisine</option>
            <option value="dish_type">Type</option>
            <option value="significance">Significance</option>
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
        <p className="text-center text-muted">No dishes match your search.</p>
      ) : (
        <Row>
          {items.map((dish) => (
            <DishCard key={dish.id} item={dish} searchMeta={dish.search_meta} />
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

export default DishesPage;