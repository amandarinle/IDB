import { Container, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

function RestaurantsPage() {
  return (
    <Container className="mt-5">
      <h1 className="text-center mb-4">Restaurants</h1>

      <Row>
        <Col md={4}>
          <Card>
            <Card.Img variant="top" src="Photos/restaurant1.png" alt="Quan Ba Ky" />
            <Card.Body>
              <Card.Title>Quan Ba Ky</Card.Title>
              <Card.Text><strong>City:</strong> Houston, TX</Card.Text>
              <Card.Text><strong>Cuisine:</strong> Vietnamese, Seafood</Card.Text>
              <Card.Text><strong>Year Founded:</strong> 1985</Card.Text>
              <Card.Text><strong>Heritage:</strong> Vietnamese, family-run</Card.Text>
              <Link to="/restaurants/1" className="btn btn-primary">Learn More</Link>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card>
            <Card.Img variant="top" src="Photos/restaurant2.png" alt="Yenat Guada Ethiopian Cuisine" />
            <Card.Body>
              <Card.Title>Yenat Guada Ethiopian Cuisine</Card.Title>
              <Card.Text><strong>City:</strong> Dallas, TX</Card.Text>
              <Card.Text><strong>Cuisine:</strong> Ethiopian</Card.Text>
              <Card.Text><strong>Year Founded:</strong> 2002</Card.Text>
              <Card.Text><strong>Heritage:</strong> Ethiopian, authentic spices</Card.Text>
              <Link to="/restaurants/2" className="btn btn-primary">Learn More</Link>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card>
            <Card.Img variant="top" src="Photos/restaurant3.png" alt="Eldorado Cafe" />
            <Card.Body>
              <Card.Title>Eldorado Cafe</Card.Title>
              <Card.Text><strong>City:</strong> Austin, TX</Card.Text>
              <Card.Text><strong>Cuisine:</strong> Mexican, Tex-Mex</Card.Text>
              <Card.Text><strong>Year Founded:</strong> 1978</Card.Text>
              <Card.Text><strong>Heritage:</strong> Mexican-American fusion</Card.Text>
              <Link to="/restaurants/3" className="btn btn-primary">Learn More</Link>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default RestaurantsPage;