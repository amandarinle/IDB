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

function HeritageCard({ item, searchMeta }) {
  const h = searchMeta?.highlights;
  return (
    <Col xs={12} md={6} lg={4} className="mb-4">
      <Card className="h-100">
        <Card.Img
          variant="top"
          src={item.flag_image_url || "/Photos/Flag_of_Mexico.jpg"}
          alt={item.name}
          style={{ height: "200px", objectFit: "cover" }}
        />
        <Card.Body>
          <Card.Title>{renderField(item, "name", h)}</Card.Title>
          <Card.Text><strong>Country:</strong> {renderField(item, "country_name", h)}</Card.Text>
          <Card.Text><strong>Region:</strong> {renderField(item, "region", h)}</Card.Text>
          <Card.Text><strong>Migration Period:</strong> {item.migration_period || "N/A"}</Card.Text>
          <Card.Text><strong>Primary Religion:</strong> {renderField(item, "primary_religion", h)}</Card.Text>
          <Card.Text><strong>Restaurants:</strong> {item.num_restaurants ?? "N/A"}</Card.Text>
          <Link to={`/cultures/${item.id}`} className="btn btn-primary">Learn More</Link>
        </Card.Body>
      </Card>
    </Col>
  );
}

export default HeritageCard;