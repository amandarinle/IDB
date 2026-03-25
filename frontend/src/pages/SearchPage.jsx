import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Container, Row, Form, Badge } from "react-bootstrap";
import RestaurantCard from "../components/RestaurantCard";
import HeritageCard from "../components/HeritageCard";
import DishCard from "../components/DishCard";
import { API_BASE } from "../api";

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const [input, setInput] = useState(query);
  const [restaurants, setRestaurants] = useState([]);
  const [heritages, setHeritages] = useState([]);
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (!query) return;
    setLoading(true);
    setSearched(true);

    const params = `search=${encodeURIComponent(query)}&per_page=6`;

    Promise.all([
      fetch(`${API_BASE}/restaurants?${params}`).then((r) => r.json()),
      fetch(`${API_BASE}/heritages?${params}`).then((r) => r.json()),
      fetch(`${API_BASE}/dishes?${params}`).then((r) => r.json()),
    ]).then(([rData, hData, dData]) => {
      setRestaurants(rData.items || []);
      setHeritages(hData.items || []);
      setDishes(dData.items || []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [query]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (input.trim()) setSearchParams({ q: input.trim() });
  };

  const totalResults = restaurants.length + heritages.length + dishes.length;

  return (
    <Container className="mt-4">
      <h2>Search</h2>

      <form onSubmit={handleSearch} className="mb-4">
        <div className="d-flex gap-2">
          <Form.Control
            type="text"
            placeholder="Search restaurants, dishes, cultures..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">Search</button>
        </div>
      </form>

      {loading && <p className="text-center">Searching...</p>}

      {!loading && searched && totalResults === 0 && (
        <p className="text-center text-muted">No results found for "{query}".</p>
      )}

      {!loading && restaurants.length > 0 && (
        <>
          <h4 className="mb-3">
            Restaurants <Badge bg="secondary">{restaurants.length}</Badge>
          </h4>
          <Row className="mb-4">
            {restaurants.map((r) => (
              <RestaurantCard key={r.id} item={r} searchMeta={r.search_meta} />
            ))}
          </Row>
        </>
      )}

      {!loading && heritages.length > 0 && (
        <>
          <h4 className="mb-3">
            Cultural Heritages <Badge bg="secondary">{heritages.length}</Badge>
          </h4>
          <Row className="mb-4">
            {heritages.map((h) => (
              <HeritageCard key={h.id} item={h} searchMeta={h.search_meta} />
            ))}
          </Row>
        </>
      )}

      {!loading && dishes.length > 0 && (
        <>
          <h4 className="mb-3">
            Dishes <Badge bg="secondary">{dishes.length}</Badge>
          </h4>
          <Row className="mb-4">
            {dishes.map((d) => (
              <DishCard key={d.id} item={d} searchMeta={d.search_meta} />
            ))}
          </Row>
        </>
      )}
    </Container>
  );
}

export default SearchPage;