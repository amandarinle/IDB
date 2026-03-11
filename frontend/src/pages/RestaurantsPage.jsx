import { useEffect, useState } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import { fetchRestaurants } from "../api";

const restaurantImages = {
  "Quan Ba Ky": "/Photos/restaurant1.png",
  "Yenat Guada Ethiopian Cuisine": "/Photos/restaurant2.png",
  "Eldorado Cafe": "/Photos/restaurant3.png",
};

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
                src={restaurantImages[restaurant.name] || "/Photos/restaurant1.png"}
                alt={restaurant.name}
              />
              <Card.Body>
                <Card.Title>{restaurant.name}</Card.Title>
                <Card.Text><strong>City:</strong> {restaurant.city}</Card.Text>
                <Card.Text><strong>Cuisine:</strong> {restaurant.cuisine_label}</Card.Text>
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