import { useEffect, useState } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import { fetchCultures } from "../api";

const cultureImages = {
  Mexican: "/Photos/Flag_of_Mexico.jpg",
  Ethiopian: "/Photos/Flag_of_Ethiopia.jpg",
  Vietnamese: "/Photos/Flag_of_Vietnam.jpg",
};

function CulturesPage() {
  const [cultures, setCultures] = useState([]);

  useEffect(() => {
    fetchCultures()
      .then((data) => setCultures(data.items || []))
      .catch((err) => console.error("Error fetching cultures:", err));
  }, []);

  return (
    <Container className="mt-5">
      <h1 className="text-center mb-4">Cultural Heritage in Texas Cuisine</h1>
      <p className="text-center mb-4">Number of cultures: {cultures.length}</p>

      <Row>
        {cultures.map((culture) => (
          <Col xs={12} md={6} lg={4} className="mb-4" key={culture.id}>
            <Card className="h-100">
              <Card.Img
                variant="top"
                src={culture.flag_image_url || "/Photos/Flag_of_Mexico.jpg"}
                alt={culture.name}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <Card.Body>
                <Card.Title>{culture.name}</Card.Title>
                <Card.Text><strong>Country:</strong> {culture.country_name}</Card.Text>
                <Card.Text><strong>Region:</strong> {culture.region}</Card.Text>
                <Card.Text><strong>Migration Year:</strong> {culture.migration_period}</Card.Text>
                <Card.Text><strong>Primary Religion:</strong> {culture.primary_religion}</Card.Text>
                <Card.Text><strong>Restaurants:</strong> {culture.num_restaurants}</Card.Text>
                <Link to={`/cultures/${culture.id}`} className="btn btn-primary">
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

export default CulturesPage;