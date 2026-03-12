import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap";
import { fetchCultureById } from "../api";

function CultureDetailPage() {
  const { id } = useParams();
  const [culture, setCulture] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCultureById(id)
      .then((data) => { setCulture(data); setLoading(false); })
      .catch((err) => { console.error(err); setLoading(false); });
  }, [id]);

  if (loading) return <Container className="mt-5"><h1>Loading...</h1></Container>;
  if (!culture || culture.error) return <Container className="mt-5"><h1>Culture not found</h1></Container>;

  return (
    <Container className="mt-5">
      <h1 className="text-center mb-4">{culture.name}</h1>

      <Row className="mb-5">
        <Col md={6} className="mb-3">
          {culture.flag_image_url && (
            <img src={culture.flag_image_url} alt={`${culture.name} flag`} className="img-fluid mb-3" />
          )}
          <h5>Details</h5>
          <p><strong>Country:</strong> {culture.country_name}</p>
          <p><strong>Region:</strong> {culture.region}</p>
          <p><strong>Migration Period:</strong> {culture.migration_period}</p>
          <p><strong>Primary Religion:</strong> {culture.primary_religion}</p>
          <p><strong>Associated Restaurants:</strong> {culture.num_restaurants}</p>
          {culture.wikipedia_url && (
            <a href={culture.wikipedia_url} className="btn btn-outline-secondary mt-2" target="_blank" rel="noreferrer">
              Wikipedia
            </a>
          )}
        </Col>

        <Col md={6} className="mb-3">
          {culture.map_embed_url && (
            <>
              <h5>Region of Origin</h5>
              <iframe
                src={culture.map_embed_url}
                className="w-100"
                style={{ height: "350px", border: "1px solid #ccc" }}
                allowFullScreen
                title={`${culture.name} map`}
              />
            </>
          )}
        </Col>
      </Row>

      {culture.summary_text && (
        <section className="mb-5">
          <h3>Summary</h3>
          <p>{culture.summary_text}</p>
        </section>
      )}

      {culture.history_text && (
        <section className="mb-5">
          <h3>History in Texas</h3>
          <p>{culture.history_text}</p>
        </section>
      )}

      {culture.related_restaurants?.length > 0 && (
        <>
          <h3 className="mb-3">Related Restaurants</h3>
          <Row className="mb-4">
            {culture.related_restaurants.map((r) => (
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

      {culture.related_dishes?.length > 0 && (
        <>
          <h3 className="mb-3">Related Dishes</h3>
          <Row className="mb-4">
            {culture.related_dishes.map((dish) => (
              <Col md={4} className="mb-4" key={dish.id}>
                <Card className="h-100">
                  <Card.Img variant="top" src={(dish.image_urls && dish.image_urls[0]) || "/Photos/chilaquiles.jpg"} alt={dish.name} style={{ height: "180px", objectFit: "cover" }} />
                  <Card.Body>
                    <Card.Title>{dish.name}</Card.Title>
                    <Card.Text><strong>Cuisine:</strong> {dish.cuisine}</Card.Text>
                    <Card.Text><strong>Type:</strong> {dish.dish_type}</Card.Text>
                    <Link to={`/dishes/${dish.id}`} className="btn btn-primary">Learn More</Link>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </>
      )}

      <div className="mt-4 d-flex justify-content-center">
        <Link to="/cultures" className="btn btn-secondary">Back to Cultural Heritage</Link>
      </div>
    </Container>
  );
}

export default CultureDetailPage;