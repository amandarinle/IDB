import { useParams, Link } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap";

const cultures = {
  "1": {
    name: "Mexican Culture",
    map: "https://www.google.com/maps?q=Mexico&output=embed",
    title: "About Mexican Culture",
    paragraphs: [
      "Mexican culture is a vibrant blend of Indigenous traditions and Spanish influences, shaped by centuries of history and rich regional diversity. Family, community, and celebrations play central roles in daily life, with festivals like Día de los Muertos and Cinco de Mayo highlighting the country’s unique traditions.",
      "Religion has a strong influence on Mexican culture, with Catholicism deeply intertwined with local customs, festivals, and architecture. Traditional cuisine is a cornerstone of culture, with dishes like tacos, tamales, mole, and chiles en nogada representing regional flavors and culinary history."
    ],
    images: ["../public/Photos/mexican-culture.jpg", "../public/Photos/mexico-landmark.jpg"],
    wiki1: "https://en.wikipedia.org/wiki/Mexico?embedded=true",
    wiki2: "https://en.wikipedia.org/wiki/History_of_Mexican_Americans_in_Texas?embedded=true",
    restaurant: {
      title: "Eldorado Cafe",
      image: "../public/Photos/restaurant3.png",
      city: "Austin, TX",
      cuisine: "Mexican, Tex-Mex",
      year: "1978",
      heritage: "Mexican-American fusion",
      to: "/restaurants/3"
    },
    dish: {
      title: "Chilaquiles",
      image: "../public/Photos/chilaquiles.jpg",
      cuisine: "Mexican",
      ingredients: "Tortilla, salsa, eggs",
      type: "Breakfast",
      significance: "Traditional comfort dish",
      to: "/dishes/1"
    }
  },
  "2": {
    name: "Ethiopian Culture",
    map: "https://www.google.com/maps?q=Ethiopia&output=embed",
    title: "About Ethiopian Culture",
    paragraphs: [
      "Ethiopian culture is one of the oldest and most distinctive in the world, shaped by thousands of years of history, diverse ethnic groups, and deep-rooted traditions. Unlike many African nations, Ethiopia was never fully colonized, which has allowed it to preserve its unique languages, customs, and national identity.",
      "Religion plays a central role in Ethiopian life, particularly Ethiopian Orthodox Christianity and Islam, which have influenced art, architecture, music, and daily practices. Historic landmarks such as the rock-hewn churches of Lalibela reflect the country’s spiritual and architectural heritage."
    ],
    images: ["../public/Photos/mountains.jpg", "../public/Photos/ethiopia-culture.jpg"],
    wiki1: "https://en.wikipedia.org/wiki/Ethiopia?embedded=true",
    wiki2: "https://en.wikipedia.org/wiki/Ethiopian_Americans?embedded=true",
    restaurant: {
      title: "Yenat Guada Ethiopian Cuisine",
      image: "../public/Photos/restaurant2.png",
      city: "Dallas, TX",
      cuisine: "Ethiopian",
      year: "2002",
      heritage: "Ethiopian, authentic spices",
      to: "/restaurants/2"
    },
    dish: {
      title: "Shiro Wat",
      image: "../public/Photos/shiro.jpg",
      cuisine: "Ethiopian",
      ingredients: "Chickpeas, Onion, Garlic",
      type: "Main",
      significance: "Festive ceremonial dish",
      to: "/dishes/2"
    }
  },
  "3": {
    name: "Vietnamese Culture",
    map: "https://www.google.com/maps?q=Vietnam&output=embed",
    title: "About Vietnamese Culture",
    paragraphs: [
      "Vietnamese culture is a rich blend of indigenous traditions and influences from China, France, and other neighboring regions, shaped by thousands of years of history. Family and community are central to daily life, with Confucian values emphasizing respect for elders, social harmony, and education.",
      "Religion and spirituality play an important role in Vietnamese culture, with a mix of Buddhism, Taoism, Confucianism, and folk practices guiding moral values, rituals, and celebrations."
    ],
    images: ["/Photos/rice-farmer.jpg", "/Photos/aodai.jpg"],
    wiki1: "https://en.wikipedia.org/wiki/Vietnam?embedded=true",
    wiki2: "https://en.wikipedia.org/wiki/History_of_Vietnamese_Americans_in_Houston?embedded=true",
    restaurant: {
      title: "Quan Ba Ky",
      image: "../public/Photos/restaurant1.png",
      city: "Houston, TX",
      cuisine: "Vietnamese, Seafood",
      year: "1985",
      heritage: "Vietnamese, family-run",
      to: "/restaurants/1"
    },
    dish: {
      title: "Bun Bo Hue",
      image: "../public/Photos/bunbohue.jpg",
      cuisine: "Vietnamese",
      ingredients: "Beef, noodles, lemongrass",
      type: "Main",
      significance: "Central Vietnamese specialty",
      to: "/dishes/3"
    }
  }
};

function CultureDetailPage() {
  const { id } = useParams();
  const culture = cultures[id];

  if (!culture) {
    return (
      <Container className="mt-5">
        <h1>Culture not found</h1>
      </Container>
    );
  }

  return (
    <Container className="mt-5">
      <h1 className="text-center mb-4">{culture.name}</h1>

      <Row className="g-0 mb-4 justify-content-center align-items-center">
        <Col md={6} className="mb-4 mb-md-0">
          <h5>Region of Origin</h5>
          <iframe
            src={culture.map}
            className="w-100"
            style={{ height: "350px", border: "1px solid #ccc" }}
            title={`${culture.name} map`}
            allowFullScreen
          />
        </Col>

        <Col md={6}>
          <h5>{culture.title}</h5>
          {culture.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={6} className="mb-3">
          <img src={culture.images[0]} alt={culture.name} className="img-fluid" />
        </Col>
        <Col md={6} className="mb-3">
          <img src={culture.images[1]} alt={culture.name} className="img-fluid" />
        </Col>
      </Row>

      <Row className="mb-5">
        <Col md={6} className="mb-3">
          <h5>Country Overview</h5>
          <iframe
            src={culture.wiki1}
            className="w-100"
            style={{ height: "300px", border: "none" }}
            title="Country Overview"
            allowFullScreen
          />
        </Col>
        <Col md={6} className="mb-3">
          <h5>History in Texas</h5>
          <iframe
            src={culture.wiki2}
            className="w-100"
            style={{ height: "300px", border: "none" }}
            title="History in Texas"
            allowFullScreen
          />
        </Col>
      </Row>

      <h3 className="mb-3">Related Restaurants & Dishes</h3>
      <Row>
        <Col md={4} className="mb-4">
          <Card>
            <Card.Img variant="top" src={culture.restaurant.image} alt={culture.restaurant.title} />
            <Card.Body>
              <Card.Title>{culture.restaurant.title}</Card.Title>
              <Card.Text><strong>City:</strong> {culture.restaurant.city}</Card.Text>
              <Card.Text><strong>Cuisine:</strong> {culture.restaurant.cuisine}</Card.Text>
              <Card.Text><strong>Year Founded:</strong> {culture.restaurant.year}</Card.Text>
              <Card.Text><strong>Heritage:</strong> {culture.restaurant.heritage}</Card.Text>
              <Link to={culture.restaurant.to} className="btn btn-primary">Learn More</Link>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4} className="mb-4">
          <Card>
            <Card.Img variant="top" src={culture.dish.image} alt={culture.dish.title} />
            <Card.Body>
              <Card.Title>{culture.dish.title}</Card.Title>
              <Card.Text><strong>Cuisine:</strong> {culture.dish.cuisine}</Card.Text>
              <Card.Text><strong>Ingredients:</strong> {culture.dish.ingredients}</Card.Text>
              <Card.Text><strong>Type:</strong> {culture.dish.type}</Card.Text>
              <Card.Text><strong>Significance:</strong> {culture.dish.significance}</Card.Text>
              <Link to={culture.dish.to} className="btn btn-primary">Learn More</Link>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default CultureDetailPage;