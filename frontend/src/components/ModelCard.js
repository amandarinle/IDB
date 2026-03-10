import React from "react";
import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function ModelCard({ item, type }) {
  return (
    <Card className="h-100">
      <Card.Img variant="top" src={item.image_url} />
      <Card.Body>
        <Card.Title>{item.name}</Card.Title>
        {item.city && <Card.Text><strong>City:</strong> {item.city}</Card.Text>}
        {item.cuisine && <Card.Text><strong>Cuisine:</strong> {item.cuisine}</Card.Text>}
        {item.year_founded && <Card.Text><strong>Year Founded:</strong> {item.year_founded}</Card.Text>}
        {item.heritage && <Card.Text><strong>Heritage:</strong> {item.heritage}</Card.Text>}
        {item.region && <Card.Text><strong>Region:</strong> {item.region}</Card.Text>}
        {item.dish_type && <Card.Text><strong>Type:</strong> {item.dish_type}</Card.Text>}
        <Button as={Link} to={`/${type}/${item.id}`}>
          Learn More
        </Button>
      </Card.Body>
    </Card>
  );
}

export default ModelCard;