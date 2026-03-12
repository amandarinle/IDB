import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap";
import { fetchRestaurantById } from "../api";

function RestaurantDetailPage() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRestaurantById(id)
      .then((data) => {
        setRestaurant(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching restaurant:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <Container className="mt-5"><h1>Loading...</h1></Container>;
  if (!restaurant || restaurant.error) return <Container className="mt-5"><h1>Restaurant not found</h1></Container>;

  return (
    <Container className="mt-5">
      <h1 className="text-center mb-4">{restaurant.name}</h1>

      <Row className="mb-5">
        <Col md={6} className="mb-3">
          <Card>
            <Card.Img
              variant="top"
              src={restaurant.image_url || "/Photos/restaurant1.png"}
              alt={restaurant.name}
              style={{ height: "250px", objectFit: "cover" }}
            />
            <Card.Body>
              <p><strong>Cuisine:</strong> {restaurant.cuisine_label}</p>
              <p><strong>City:</strong> {restaurant.city}, {restaurant.state}</p>
              <p><strong>Address:</strong> {restaurant.address || "N/A"}</p>
              <p><strong>Rating:</strong> {restaurant.rating} ⭐</p>
              <p><strong>Price:</strong> {restaurant.price_level || "N/A"}</p>
              <p><strong>Year Founded:</strong> {restaurant.year_founded || "N/A"}</p>
              <p><strong>Heritage:</strong> {restaurant.heritage_summary || "N/A"}</p>
              {restaurant.website_url && (
                <a href={restaurant.website_url} target="_blank" rel="noreferrer" className="btn btn-outline-primary mt-2">
                  Visit Website
                </a>
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} className="mb-3">
          {restaurant.about_text && (
            <>
              <h5>About</h5>
              <p>{restaurant.about_text}</p>
            </>
          )}
          {restaurant.short_description && (
            <>
              <h5>Description</h5>
              <p>{restaurant.short_description}</p>
            </>
          )}
          {restaurant.latitude && restaurant.longitude && (
            <>
              <h5>Location</h5>
              <iframe
                title="map"
                width="100%"
                height="250"
                style={{ border: 0 }}
                src={`https://www.google.com/maps?q=${restaurant.latitude},${restaurant.longitude}&output=embed`}
              />
            </>
          )}
        </Col>
      </Row>

      {restaurant.related_dishes?.length > 0 && (
        <>
          <h3 className="mb-3">Related Dishes</h3>
          <Row className="mb-4">
            {restaurant.related_dishes.map((dish) => (
              <Col md={4} className="mb-4" key={dish.id}>
                <Card className="h-100">
                  <Card.Img variant="top" src={(d.image_urls && d.image_urls[0]) || "/Photos/chilaquiles.jpg"} alt={d.name} style={{ height: "200px", objectFit: "cover" }} />
                  <Card.Body>
                    <Card.Title>{d.name}</Card.Title>
                    <Card.Text><strong>Cuisine:</strong> {d.cuisine}</Card.Text>
                    <Card.Text><strong>Ingredients:</strong> {(d.ingredients || []).slice(0, 4).join(", ")}{d.ingredients?.length > 4 ? "..." : ""}</Card.Text>
                    <Card.Text><strong>Type:</strong> {d.dish_type}</Card.Text>
                    <Card.Text><strong>Significance:</strong> {d.significance}</Card.Text>
                    <Link to={`/dishes/${d.id}`} className="btn btn-primary">Learn More</Link>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </>
      )}

      {restaurant.related_heritages?.length > 0 && (
        <>
          <h3 className="mb-3">Related Cultural Heritages</h3>
          <Row className="mb-4">
            {restaurant.related_heritages.map((heritage) => (
              <Col md={4} className="mb-4" key={heritage.id}>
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
              </Col>
            ))}
          </Row>
        </>
      )}

      <div className="mt-4 d-flex justify-content-center">
        <Link to="/restaurants" className="btn btn-secondary">Back to Restaurants</Link>
      </div>
    </Container>
  );
}

export default RestaurantDetailPage;