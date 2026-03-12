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

  const wikiEmbedUrl = culture.wikipedia_title
    ? `https://en.wikipedia.org/wiki/${encodeURIComponent(culture.wikipedia_title)}?embedded=true`
    : null;

  return (
    <Container className="mt-5">
      <h1 className="text-center mb-4">{culture.name}</h1>

      {/* ROW 1: Map + Description */}
      <Row className="g-0 mb-4 justify-content-center align-items-center">
        <Col md={6} className="mb-4 mb-md-0">
          <h5>Region of Origin</h5>
          {culture.map_embed_url && (
            <iframe src={culture.map_embed_url} className="w-100" style={{ height: "350px", border: "1px solid #ccc" }} allowFullScreen title={`${culture.name} map`} />
          )}
        </Col>
        <Col md={6}>
          <h5>About {culture.name}</h5>
          <p><strong>Country:</strong> {culture.country_name}</p>
          <p><strong>Region:</strong> {culture.region}</p>
          <p><strong>Migration Period:</strong> {culture.migration_period}</p>
          <p><strong>Primary Religion:</strong> {culture.primary_religion}</p>
          <p><strong>Associated Restaurants:</strong> {culture.num_restaurants}</p>
          {culture.summary_text && <p className="mt-3">{culture.summary_text}</p>}
          {culture.history_text && <p>{culture.history_text}</p>}
        </Col>
      </Row>

      {/* ROW 2: Two Images */}
      {culture.gallery_images?.length > 0 && (
        <Row className="mb-4">
          {culture.gallery_images.slice(0, 2).map((img, i) => (
            <Col md={6} className="mb-3" key={i}>
              <figure className="mb-0">
                <img src={img} alt={`${culture.name} cultural image ${i + 1}`} className="img-fluid w-100" style={{ height: "250px", objectFit: "cover" }} />
                <figcaption className="mt-2 text-muted small">
                  {i === 0
                    ? `A scene representing the landscapes and traditions of ${culture.country_name || culture.name}.`
                    : `Cultural practices and daily life associated with ${culture.name} heritage.`}
                </figcaption>
              </figure>
            </Col>
          ))}
        </Row>
      )}

      {/* ROW 3: Flag + Wikipedia */}
      <Row className="mb-5">
        <Col md={6} className="mb-3">
          <h5>Country Overview</h5>
          {culture.flag_image_url && (
            <img src={culture.flag_image_url} alt={`${culture.name} flag`} className="img-fluid mb-3" style={{ maxHeight: "120px" }} />
          )}
          {wikiEmbedUrl && (
            <iframe src={wikiEmbedUrl} className="w-100" style={{ height: "300px", border: "none" }} title="Country Overview" />
          )}
        </Col>
        <Col md={6} className="mb-3">
          <h5>History in Texas</h5>
          <iframe
            src={`https://en.wikipedia.org/wiki/${encodeURIComponent(culture.wikipedia_title + "_in_Texas")}?embedded=true`}
            className="w-100"
            style={{ height: "300px", border: "none" }}
            title="History in Texas"
          />
        </Col>
      </Row>

      {/* Related Restaurants */}
      {culture.related_restaurants?.length > 0 && (
        <>
          <h3 className="mb-3">Related Restaurants</h3>
          <Row className="mb-4">
            {culture.related_restaurants.slice(0, 3).map((r) => (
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
          </Row>
        </>
      )}

      {/* Related Dishes */}
      {culture.related_dishes?.length > 0 && (
        <>
          <h3 className="mb-3">Related Dishes</h3>
          <Row className="mb-4">
            {culture.related_dishes.slice(0, 3).map((dish) => (
              <Col md={4} className="mb-4" key={dish.id}>
                <Card className="h-100">
                  <Card.Img variant="top" src={(dish.image_urls && dish.image_urls[0]) || "/Photos/chilaquiles.jpg"} alt={dish.name} style={{ height: "200px", objectFit: "cover" }} />
                  <Card.Body>
                    <Card.Title>{dish.name}</Card.Title>
                    <Card.Text><strong>Cuisine:</strong> {dish.cuisine}</Card.Text>
                    <Card.Text><strong>Ingredients:</strong> {(dish.ingredients || []).slice(0, 4).join(", ")}{dish.ingredients?.length > 4 ? "..." : ""}</Card.Text>
                    <Card.Text><strong>Type:</strong> {dish.dish_type}</Card.Text>
                    <Card.Text><strong>Significance:</strong> {dish.significance}</Card.Text>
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