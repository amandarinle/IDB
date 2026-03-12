import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap";
import { fetchDishById } from "../api";

function DishDetailPage() {
  const { id } = useParams();
  const [dish, setDish] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDishById(id)
      .then((data) => { setDish(data); setLoading(false); })
      .catch((err) => { console.error(err); setLoading(false); });
  }, [id]);

  if (loading) return <Container className="mt-5"><h1>Loading...</h1></Container>;
  if (!dish || dish.error) return <Container className="mt-5"><h1>Dish not found</h1></Container>;

  const videoEmbedUrl = dish.video_url
    ? dish.video_url.replace("watch?v=", "embed/")
    : null;

  const wikiEmbedUrl = dish.wikipedia_url
    ? `https://en.wikipedia.org/wiki/${encodeURIComponent(dish.wikipedia_title || dish.name)}?embedded=true`
    : null;

  return (
    <Container className="mt-5">
      <h1 className="text-center mb-4">{dish.name}</h1>

      {/* Description */}
      {dish.short_description && (
        <p className="mb-4 text-center">{dish.short_description}</p>
      )}
      {dish.story_text && (
        <p className="mb-4 text-center text-muted">{dish.story_text}</p>
      )}

      {/* Details row */}
      <Row className="mb-3">
        <Col md={12}>
          <p>
            <strong>Cuisine:</strong> {dish.cuisine} &nbsp;|&nbsp;
            <strong>Type:</strong> {dish.dish_type} &nbsp;|&nbsp;
            <strong>Significance:</strong> {dish.significance}
          </p>
          <p>
            <strong>Ingredients:</strong> {(dish.ingredients || []).join(", ")}
          </p>
        </Col>
      </Row>

      {/* Media Grid */}
      <Row className="mb-5">

        {/* Left: Images + Wikipedia */}
        <Col md={6} className="mb-3 d-flex flex-column">
          <h5 className="mb-3">Traditional Presentation</h5>
          {(dish.image_urls || []).slice(0, 2).map((url, i) => (
            <img
              key={i}
              src={url}
              className="img-fluid mb-3 w-100"
              style={{ height: "250px", objectFit: "cover" }}
              alt={dish.name}
            />
          ))}
          {wikiEmbedUrl && (
            <>
              <h5 className="mb-3">More Info</h5>
              <iframe
                src={wikiEmbedUrl}
                className="w-100"
                style={{ height: "500px", border: "none" }}
                title={`${dish.name} Wikipedia`}
              />
            </>
          )}
        </Col>

        {/* Right: Video + Recipe */}
        <Col md={6} className="mb-3">
          {videoEmbedUrl && (
            <>
              <h5>Cooking Video</h5>
              <iframe
                className="w-100 mb-3"
                src={videoEmbedUrl}
                style={{ height: "500px", border: "none" }}
                title={`${dish.name} Cooking Video`}
                allowFullScreen
              />
            </>
          )}
          {(dish.image_urls || []).length > 2 && (
            <img
              src={dish.image_urls[2]}
              className="img-fluid mb-3 w-100"
              style={{ height: "250px", objectFit: "cover" }}
              alt={`${dish.name} ingredients`}
            />
          )}
          {dish.recipe_url && (
            <>
              <h5>Recipe</h5>
              <a href={dish.recipe_url} className="btn btn-primary" target="_blank" rel="noreferrer">
                View Online Recipe
              </a>
            </>
          )}
        </Col>
      </Row>

      {/* Related Cards */}
      <h3 className="mb-3">Related Restaurants & Cultural Connections</h3>
      <Row>
        {dish.related_restaurants?.slice(0, 3).map((r) => (
          <Col md={4} className="mb-4" key={r.id}>
            <Card className="h-100">
              <Card.Img variant="top" src={r.image_url || "/Photos/restaurant1.png"} alt={r.name} style={{ height: "200px", objectFit: "cover" }} />
              <Card.Body>
                <Card.Title>{r.name}</Card.Title>
                <Card.Text><strong>Cuisine:</strong> {r.cuisine_label}</Card.Text>
                <Card.Text><strong>City:</strong> {r.city}, {r.state}</Card.Text>
                <Card.Text><strong>Year Founded:</strong> {r.year_founded || "N/A"}</Card.Text>
                <Card.Text><strong>Heritage:</strong> {r.heritage_summary || "N/A"}</Card.Text>
                <Link to={`/restaurants/${r.id}`} className="btn btn-primary">Learn More</Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
        {dish.related_heritages?.slice(0, 3).map((h) => (
          <Col md={4} className="mb-4" key={h.id}>
            <Card className="h-100">
              <Card.Img variant="top" src={h.flag_image_url || "/Photos/Flag_of_Mexico.jpg"} alt={h.name} style={{ height: "180px", objectFit: "cover" }} />
              <Card className="h-100">
                <Card.Img variant="top" src={h.flag_image_url || "/Photos/Flag_of_Mexico.jpg"} alt={h.name} style={{ height: "200px", objectFit: "cover" }} />
                <Card.Body>
                  <Card.Title>{h.name}</Card.Title>
                  <Card.Text><strong>Country:</strong> {h.country_name}</Card.Text>
                  <Card.Text><strong>Region:</strong> {h.region}</Card.Text>
                  <Card.Text><strong>Migration Period:</strong> {h.migration_period}</Card.Text>
                  <Card.Text><strong>Primary Religion:</strong> {h.primary_religion}</Card.Text>
                  <Card.Text><strong>Restaurants:</strong> {h.num_restaurants}</Card.Text>
                  <Link to={`/cultures/${h.id}`} className="btn btn-primary">Learn More</Link>
                </Card.Body>
              </Card>
            </Card>
          </Col>
        ))}
      </Row>

      <div className="mt-4 d-flex justify-content-center">
        <Link to="/dishes" className="btn btn-secondary">Back to Dishes</Link>
      </div>
    </Container>
  );
}

export default DishDetailPage;