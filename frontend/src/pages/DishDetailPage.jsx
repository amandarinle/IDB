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

  return (
    <Container className="mt-5">
      <h1 className="text-center mb-4">{dish.name}</h1>
      {dish.short_description && <p className="text-center mb-4">{dish.short_description}</p>}

      <Row className="mb-5">
        <Col md={6} className="mb-3">
          <h5>Images</h5>
          {(dish.image_urls || []).slice(0, 2).map((url, i) => (
            <img key={i} src={url} className="img-fluid mb-3" alt={dish.name} />
          ))}
        </Col>

        <Col md={6} className="mb-3">
          {dish.video_url && (
            <>
              <h5>Cooking Video</h5>
              <iframe
                className="w-100 mb-3"
                src={dish.video_url.replace("watch?v=", "embed/")}
                style={{ height: "300px", border: "none" }}
                title={`${dish.name} video`}
                allowFullScreen
              />
            </>
          )}
          <h5>Details</h5>
          <p><strong>Cuisine:</strong> {dish.cuisine}</p>
          <p><strong>Type:</strong> {dish.dish_type}</p>
          <p><strong>Ingredients:</strong> {(dish.ingredients || []).join(", ")}</p>
          <p><strong>Significance:</strong> {dish.significance}</p>
          {dish.recipe_url && (
            <a href={dish.recipe_url} className="btn btn-primary mt-2" target="_blank" rel="noreferrer">
              View Recipe
            </a>
          )}
          {dish.wikipedia_url && (
            <a href={dish.wikipedia_url} className="btn btn-outline-secondary mt-2 ms-2" target="_blank" rel="noreferrer">
              Wikipedia
            </a>
          )}
        </Col>
      </Row>

      {dish.story_text && (
        <section className="mb-5">
          <h3>Story</h3>
          <p>{dish.story_text}</p>
        </section>
      )}

      {dish.related_restaurants?.length > 0 && (
        <>
          <h3 className="mb-3">Related Restaurants</h3>
          <Row className="mb-4">
            {dish.related_restaurants.map((r) => (
              <Col md={4} className="mb-4" key={r.id}>
                <Card className="h-100">
                  <Card.Img variant="top" src={r.image_url || "/Photos/restaurant1.png"} alt={r.name} style={{ height: "180px", objectFit: "cover" }} />
                  <Card.Body>
                    <Card.Title>{r.name}</Card.Title>
                    <Card.Text><strong>City:</strong> {r.city}, {r.state}</Card.Text>
                    <Card.Text><strong>Cuisine:</strong> {r.cuisine_label}</Card.Text>
                    <Card.Text><strong>Rating:</strong> {r.rating} ⭐</Card.Text>
                    <Link to={`/restaurants/${r.id}`} className="btn btn-primary">Learn More</Link>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </>
      )}

      {dish.related_heritages?.length > 0 && (
        <>
          <h3 className="mb-3">Related Cultural Heritages</h3>
          <Row className="mb-4">
            {dish.related_heritages.map((h) => (
              <Col md={4} className="mb-4" key={h.id}>
                <Card className="h-100">
                  <Card.Img variant="top" src={h.flag_image_url || "/Photos/Flag_of_Mexico.jpg"} alt={h.name} style={{ height: "180px", objectFit: "cover" }} />
                  <Card.Body>
                    <Card.Title>{h.name}</Card.Title>
                    <Card.Text><strong>Region:</strong> {h.region}</Card.Text>
                    <Card.Text><strong>Migration:</strong> {h.migration_period}</Card.Text>
                    <Link to={`/cultures/${h.id}`} className="btn btn-primary">Learn More</Link>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </>
      )}

      <div className="mt-4 d-flex justify-content-center">
        <Link to="/dishes" className="btn btn-secondary">Back to Dishes</Link>
      </div>
    </Container>
  );
}

export default DishDetailPage;