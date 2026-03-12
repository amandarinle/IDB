import { useEffect, useState } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import { fetchRestaurants } from "../api";

function RestaurantsPage() {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    fetchRestaurants()
      .then((data) => setRestaurants(data.items || []))
      .catch((err) => console.error("Error fetching restaurants:", err));
  }, []);

  return (
    <Container className="mt-5">
      <h1 className="text-center mb-4">Restaurants</h1>
      <p className="text-center mb-4">Number of restaurants: {restaurants.length}</p>

      <Row>
        {restaurants.map((restaurant) => (
          <Col xs={12} md={6} lg={4} className="mb-4" key={restaurant.id}>
            <Card className="h-100">
              <Card.Img
                variant="top"
                src={restaurant.image_url || "/Photos/restaurant1.png"}
                alt={restaurant.name}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <Card.Body>
                <Card.Title>{restaurant.name}</Card.Title>
                <Card.Text><strong>City:</strong> {restaurant.city}, {restaurant.state}</Card.Text>
                <Card.Text><strong>Cuisine:</strong> {restaurant.cuisine_label}</Card.Text>
                <Card.Text><strong>Year Founded:</strong> {restaurant.year_founded || "N/A"}</Card.Text>
                <Card.Text><strong>Rating:</strong> {restaurant.rating} ⭐</Card.Text>
                <Card.Text><strong>Price:</strong> {restaurant.price_level || "N/A"}</Card.Text>
                <Link to={`/restaurants/${restaurant.id}`} className="btn btn-primary">
                  Learn More
                </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default RestaurantsPage;