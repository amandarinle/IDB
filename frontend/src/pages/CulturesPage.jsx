import { Container, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

function CulturesPage() {
  return (
    <Container className="mt-5">
      <h1 className="text-center mb-4">Cultural Heritage in Texas Cuisine</h1>

      <Row>
        <Col xs={12} md={6} lg={4} className="mb-4">
          <Card className="h-100">
            <Card.Img variant="top" src="/Photos/Flag_of_Mexico.jpg" alt="Mexican Culture" />
            <Card.Body>
              <Card.Title>Mexican</Card.Title>
              <Card.Text><strong>Region:</strong> Mexico</Card.Text>
              <Card.Text><strong>Texas Migration:</strong> 1900s–present</Card.Text>
              <Card.Text><strong>Primary Religion:</strong> Catholicism</Card.Text>
              <Card.Text><strong>Restaurants:</strong> 1</Card.Text>
              <Link to="/cultures/1" className="btn btn-primary">Learn More</Link>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} md={6} lg={4} className="mb-4">
          <Card className="h-100">
            <Card.Img variant="top" src="/Photos/Flag_of_Ethiopia.jpg" alt="Ethiopian Culture" />
            <Card.Body>
              <Card.Title>Ethiopian</Card.Title>
              <Card.Text><strong>Region:</strong> East Africa</Card.Text>
              <Card.Text><strong>Texas Migration:</strong> 1980s–present</Card.Text>
              <Card.Text><strong>Primary Religion:</strong> Orthodox Christianity</Card.Text>
              <Card.Text><strong>Restaurants:</strong> 1</Card.Text>
              <Link to="/cultures/2" className="btn btn-primary">Learn More</Link>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} md={6} lg={4} className="mb-4">
          <Card className="h-100">
            <Card.Img variant="top" src="/Photos/Flag_of_Vietnam.jpg" alt="Vietnamese Culture" />
            <Card.Body>
              <Card.Title>Vietnamese</Card.Title>
              <Card.Text><strong>Region:</strong> Southeast Asia</Card.Text>
              <Card.Text><strong>Texas Migration:</strong> Post-1975</Card.Text>
              <Card.Text><strong>Primary Religion:</strong> Buddhism</Card.Text>
              <Card.Text><strong>Restaurants:</strong> 1</Card.Text>
              <Link to="/cultures/3" className="btn btn-primary">Learn More</Link>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default CulturesPage;