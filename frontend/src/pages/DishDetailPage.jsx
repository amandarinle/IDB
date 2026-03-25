import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap";
import { fetchDishById } from "../api";
import RestaurantCard from "../components/RestaurantCard";
import HeritageCard from "../components/HeritageCard";

function DishDetailPage() {
  const { id } = useParams();
  const [dish, setDish] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDishById(id)
      .then((data) => { setDish(data); setLoading(false); })
      .catch((err) => { console.error(err); setLoading(false); });
  }, [id]);

  if (loading) return <Container className="mt-5"><h1>Loading...</h1></Container>;
  if (!dish || dish.error) return <Container className="mt-5"><h1>Dish not found</h1></Container>;

  const videoEmbedUrl = dish.video_url
    ? dish.video_url.replace("watch?v=", "embed/")
    : null;

  const wikiEmbedUrl = dish.wikipedia_title
    ? `https://en.wikipedia.org/wiki/${encodeURIComponent(dish.wikipedia_title)}?embedded=true`
    : null;

  return (
    <Container className="mt-5">
      <h1 className="text-center mb-4">{dish.name}</h1>

      {dish.allergy_concerns && (
        <p className="mb-2 text-center text-danger"><strong>Allergy Concerns:</strong> {dish.allergy_concerns}</p>
      )}

      <Row className="justify-content-center mb-5">
        <Col md={8} className="text-center">
          {dish.short_description && (
            <p className="lead mb-3">{dish.short_description}</p>
          )}
          <div className="d-flex flex-wrap justify-content-center gap-3 mb-3">
            {dish.cuisine && (
              <span className="badge bg-secondary fs-6">{dish.cuisine}</span>
            )}
            {dish.dish_type && (
              <span className="badge bg-secondary fs-6">{dish.dish_type}</span>
            )}
          </div>
          {dish.ingredients?.length > 0 && (
            <p className="text-muted"><strong>Ingredients:</strong> {dish.ingredients.join(", ")}</p>
          )}
          {dish.significance && (
            <p className="text-muted"><strong>Significance:</strong> {dish.significance}</p>
          )}
          {dish.story_text && (
            <p className="mt-3 fst-italic text-muted">{dish.story_text}</p>
          )}
        </Col>
      </Row>

      <Row className="mb-5">
        <Col md={6} className="mb-3 d-flex flex-column">
          <h5 className="mb-3">Traditional Presentation</h5>
          {(dish.image_urls || []).slice(0, 2).map((url, i) => (
            <img key={i} src={url} className="img-fluid mb-3 w-100" style={{ height: "250px", objectFit: "cover" }} alt={dish.name} />
          ))}
          {wikiEmbedUrl && (
            <>
              <h5 className="mb-3">More Info</h5>
              <iframe src={wikiEmbedUrl} className="w-100" style={{ height: "500px", border: "none" }} title={`${dish.name} Wikipedia`} />
            </>
          )}
        </Col>
        <Col md={6} className="mb-3">
          {videoEmbedUrl && (
            <>
              <h5>Cooking Video</h5>
              <iframe className="w-100 mb-3" src={videoEmbedUrl} style={{ height: "500px", border: "none" }} title={`${dish.name} Cooking Video`} allowFullScreen />
            </>
          )}
          {(dish.image_urls || []).length > 2 && (
            <img src={dish.image_urls[2]} className="img-fluid mb-3 w-100" style={{ height: "250px", objectFit: "cover" }} alt={`${dish.name} ingredients`} />
          )}
          {dish.recipe_url && (
            <>
              <h5>Recipe</h5>
              <a href={dish.recipe_url} className="btn btn-primary" target="_blank" rel="noreferrer">View Online Recipe</a>
            </>
          )}
        </Col>
      </Row>

      {dish.related_restaurants?.length > 0 && (
        <>
          <h3 className="mb-3">Related Restaurants</h3>
          <Row className="mb-4">
            {dish.related_restaurants.slice(0, 3).map((r) => (
              <RestaurantCard key={r.id} item={r} />
            ))}
          </Row>
        </>
      )}

      {dish.related_heritages?.length > 0 && (
        <>
          <h3 className="mb-3">Related Cultural Heritages</h3>
          <Row className="mb-4">
            {dish.related_heritages.slice(0, 3).map((heritage) => (
              <HeritageCard key={heritage.id} item={heritage} />
            ))}
          </Row>
        </>
      )}

      <div className="mt-4 d-flex justify-content-center">
        <Link to="/dishes" className="btn btn-secondary">Back to Dishes</Link>
      </div>
    </Container>
  );
}

export default DishDetailPage;