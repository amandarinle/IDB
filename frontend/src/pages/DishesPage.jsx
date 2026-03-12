import { useEffect, useState } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import { fetchDishes } from "../api";

const dishImages = {
  Tacos: "/Photos/chilaquiles.jpg",
  Injera: "/Photos/shiro.jpg",
  Pho: "/Photos/bunbohue.jpg",
};

function DishesPage() {
  const [dishes, setDishes] = useState([]);

  useEffect(() => {
    fetchDishes()
      .then((data) => setDishes(data.items || []))
      .catch((err) => console.error("Error fetching dishes:", err));
  }, []);

  return (
    <Container className="mt-5">
      <h1 className="text-center mb-4">Signature Dishes</h1>
      <p className="text-center mb-4">Number of dishes: {dishes.length}</p>

      <Row>
        {dishes.map((dish) => (
          <Col xs={12} md={6} lg={4} className="mb-4" key={dish.id}>
            <Card className="h-100">
              <Card.Img
                variant="top"
                src={(dish.image_urls && dish.image_urls[0]) || "/Photos/chilaquiles.jpg"}
                alt={dish.name}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <Card.Body>
                <Card.Title>{dish.name}</Card.Title>
                <Card.Text><strong>Cuisine:</strong> {dish.cuisine}</Card.Text>
                <Card.Text><strong>Ingredients:</strong> {(dish.ingredients || []).join(", ")}</Card.Text>
                <Card.Text><strong>Type:</strong> {dish.dish_type}</Card.Text>
                <Card.Text><strong>Significance:</strong> {dish.significance}</Card.Text>
                <Link to={`/dishes/${dish.id}`} className="btn btn-primary">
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

export default DishesPage;