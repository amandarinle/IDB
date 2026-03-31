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

function DishCard({ item, searchMeta }) {
  const h = searchMeta?.highlights;
  return (
    <Col xs={12} md={6} lg={4} className="mb-4">
      <Card className="h-100">
        <Card.Img
          variant="top"
          src={(item.image_urls && item.image_urls[0]) || "/Photos/chilaquiles.jpg"}
          alt={item.name}
          style={{ height: "200px", objectFit: "cover" }}
        />
        <Card.Body>
          <Card.Title>{renderField(item, "name", h)}</Card.Title>
          <Card.Text><strong>Cuisine:</strong> {renderField(item, "cuisine", h)}</Card.Text>
          <Card.Text><strong>Type:</strong> {renderField(item, "dish_type", h)}</Card.Text>
          <Card.Text><strong>Significance:</strong> {renderField(item, "significance", h)}</Card.Text>
          <Card.Text><strong>Ingredients:</strong> {(item.ingredients || []).slice(0, 4).join(", ")}{item.ingredients?.length > 4 ? "..." : ""}</Card.Text>
          <Link to={`/dishes/${item.id}`} className="btn btn-primary">Learn More</Link>
        </Card.Body>
      </Card>
    </Col>
  );
}

export default DishCard;