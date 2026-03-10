import { Container, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

function DishesPage() {
  return (
    <Container className="mt-5">
      <h1 className="text-center mb-4">Signature Dishes</h1>

      <Row>
        <Col xs={12} md={6} lg={4} className="mb-4">
          <Card className="h-100">
            <Card.Img variant="top" src="/Photos/chilaquiles.jpg" alt="Chilaquiles" />
            <Card.Body>
              <Card.Title>Chilaquiles</Card.Title>
              <Card.Text><strong>Cuisine:</strong> Mexican</Card.Text>
              <Card.Text><strong>Ingredients:</strong> Tortilla, salsa, eggs</Card.Text>
              <Card.Text><strong>Type:</strong> Breakfast</Card.Text>
              <Card.Text><strong>Significance:</strong> Traditional comfort dish</Card.Text>
              <Link to="/dishes/1" className="btn btn-primary">Learn More</Link>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} md={6} lg={4} className="mb-4">
          <Card className="h-100">
            <Card.Img variant="top" src="/Photos/shiro.jpg" alt="Shiro Wat" />
            <Card.Body>
              <Card.Title>Shiro Wat</Card.Title>
              <Card.Text><strong>Cuisine:</strong> Ethiopian</Card.Text>
              <Card.Text><strong>Ingredients:</strong> Chickpeas, Onion, Garlic</Card.Text>
              <Card.Text><strong>Type:</strong> Main</Card.Text>
              <Card.Text><strong>Significance:</strong> Festive ceremonial dish</Card.Text>
              <Link to="/dishes/2" className="btn btn-primary">Learn More</Link>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} md={6} lg={4} className="mb-4">
          <Card className="h-100">
            <Card.Img variant="top" src="/Photos/bunbohue.jpg" alt="Bun Bo Hue" />
            <Card.Body>
              <Card.Title>Bun Bo Hue</Card.Title>
              <Card.Text><strong>Cuisine:</strong> Vietnamese</Card.Text>
              <Card.Text><strong>Ingredients:</strong> Beef, noodles, lemongrass</Card.Text>
              <Card.Text><strong>Type:</strong> Main</Card.Text>
              <Card.Text><strong>Significance:</strong> Central Vietnamese specialty</Card.Text>
              <Link to="/dishes/3" className="btn btn-primary">Learn More</Link>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default DishesPage;