import { Card, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

function renderField(item, field, highlights) {
  const text = item[field] ?? "";
  const segments = highlights?.[field];
  if (!segments) return String(text);
  return segments.map((seg, i) =>
    seg.match ? <mark key={i}>{seg.text}</mark> : <span key={i}>{seg.text}</span>
  );
}

function RestaurantCard({ item, searchMeta }) {
  const h = searchMeta?.highlights;
  return (
    <Col xs={12} md={6} lg={4} className="mb-4">
      <Card className="h-100">
        <Card.Img
          variant="top"
          src={item.image_url || "/Photos/restaurant1.png"}
          alt={item.name}
          style={{ height: "200px", objectFit: "cover" }}
        />
        <Card.Body>
          <Card.Title>{renderField(item, "name", h)}</Card.Title>
          <Card.Text><strong>Cuisine:</strong> {renderField(item, "cuisine_label", h)}</Card.Text>
          <Card.Text><strong>City:</strong> {renderField(item, "city", h)}, {item.state}</Card.Text>
          <Card.Text><strong>Year Founded:</strong> {item.year_founded || "N/A"}</Card.Text>
          <Card.Text><strong>Heritage:</strong> {renderField(item, "heritage_summary", h)}</Card.Text>
          <Link to={`/restaurants/${item.id}`} className="btn btn-primary">Learn More</Link>
        </Card.Body>
      </Card>
    </Col>
  );
}

export default RestaurantCard;