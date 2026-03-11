import { useParams, Link } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap";

const restaurants = {
  "1": {
    name: "Quan Ba Ky",
    menuImage: "../public/menu_images/restaurant1_menu.png",
    cuisine: "Vietnamese, Seafood",
    city: "Houston, TX",
    address: "1111 Example St, Houston, TX",
    rating: "4.6 ⭐",
    year: "1985",
    heritage: "Vietnamese, family-run",
    website: "https://quan-ba-ky-crawfish-vietnamese-restaurant.weeblyte.com/",
    relatedDish: {
      title: "Bun Bo Hue",
      image: "../public/Photos/bunbohue.jpg",
      to: "/dishes/3",
      cuisine: "Vietnamese",
      ingredients: "Beef, noodles, lemongrass",
      type: "Main",
      significance: "Central Vietnamese specialty"
    },
    relatedCulture: {
      title: "Vietnamese",
      image: "../public/Photos/Flag_of_Vietnam.jpg",
      to: "/cultures/3",
      region: "Southeast Asia",
      migration: "Post-1975",
      religion: "Buddhism",
      restaurants: "1"
    }
  },
  "2": {
    name: "Yenat Guada Ethiopian Cuisine",
    intro: "Yenat Guada (“Mom’s Kitchen”) brings a family-rooted Ethiopian tradition to Dallas, with authentic flavors, warm hospitality, and options for special dietary needs.",
    sections: [
      {
        title: "Welcome",
        text: "Yenat Guada is an authentic Ethiopian restaurant dedicated to warm hospitality, flavorful cuisine, and thoughtful service."
      },
      {
        title: "Our Story",
        text: "The original Yenat Guada first opened in the mid-1970s in Addis Ababa, Ethiopia."
      },
      {
        title: "Meet Kassahun Kebede",
        text: "Kassahun Kebede grew up immersed in Ethiopian culinary tradition and later opened Yenat Guada in Texas."
      }
    ],
    menuImage: "../public/menu_images/restaurant2_menu.png",
    website: "https://yenatguada.com/",
    relatedDish: {
      title: "Shiro Wat",
      image: "../public/Photos/shiro.jpg",
      to: "/dishes/2",
      cuisine: "Ethiopian",
      ingredients: "Chickpeas, Onion, Garlic",
      type: "Main",
      significance: "Festive ceremonial dish"
    },
    relatedCulture: {
      title: "Ethiopian",
      image: "../public/Photos/Flag_of_Ethiopia.jpg",
      to: "/cultures/2",
      region: "East Africa",
      migration: "1980s–present",
      religion: "Orthodox Christianity",
      restaurants: "1"
    }
  },
  "3": {
    name: "Eldorado Cafe",
    intro: "Eldorado Cafe serves Mexican-inspired comfort food in Austin, pairing bold flavors with a welcoming, community-first atmosphere.",
    sections: [
      {
        title: "About Eldorado Cafe",
        text: "Sharing good food makes life better, feeds the soul, and helps our community get stronger."
      },
      {
        title: "About Our Founders",
        text: "Chef Joel Fried developed his culinary vision through work in Austin and beyond."
      }
    ],
    menuImage: "../public/menu_images/restaurant3_menu.png",
    website: "https://www.eldoradocafeatx.com/",
    relatedDish: {
      title: "Chilaquiles",
      image: "../public/Photos/chilaquiles.jpg",
      to: "/dishes/1",
      cuisine: "Mexican",
      ingredients: "Tortilla, salsa, eggs",
      type: "Breakfast",
      significance: "Traditional comfort dish"
    },
    relatedCulture: {
      title: "Mexican",
      image: "../public/Photos/Flag_of_Mexico.jpg",
      to: "/cultures/1",
      region: "Mexico",
      migration: "1900s–present",
      religion: "Catholicism",
      restaurants: "1"
    }
  }
};

function RestaurantDetailPage() {
  const { id } = useParams();
  const restaurant = restaurants[id];

  if (!restaurant) {
    return <Container className="mt-5"><h1>Restaurant not found</h1></Container>;
  }

  return (
    <Container className="mt-5">
      <h1 className="text-center mb-4">{restaurant.name}</h1>

      {restaurant.intro && <p className="text-center mb-4">{restaurant.intro}</p>}

      <Row className="mb-5">
        <Col md={6} className="mb-3">
          {restaurant.sections ? (
            <>
              {restaurant.sections.map((section, idx) => (
                <div key={idx}>
                  <h5 className="mb-3">{section.title}</h5>
                  <p>{section.text}</p>
                </div>
              ))}
              <h5 className="mb-3">Menu</h5>
              <img src={restaurant.menuImage} className="img-fluid mb-3" alt={`Menu of ${restaurant.name}`} />
            </>
          ) : (
            <Card>
              <Card.Img variant="top" src={restaurant.menuImage} alt={`Menu of ${restaurant.name}`} />
              <Card.Body>
                <p><strong>Cuisine:</strong> {restaurant.cuisine}</p>
                <p><strong>City:</strong> {restaurant.city}</p>
                <p><strong>Address:</strong> {restaurant.address}</p>
                <p><strong>Rating:</strong> {restaurant.rating}</p>
                <p><strong>Year Founded:</strong> {restaurant.year}</p>
                <p><strong>Heritage:</strong> {restaurant.heritage}</p>
              </Card.Body>
            </Card>
          )}
        </Col>

        <Col md={6} className="mb-3">
          <h5>Restaurant Website</h5>
          <iframe
            src={restaurant.website}
            width="100%"
            height="420"
            style={{ border: 0 }}
            title={`${restaurant.name} Website`}
          />
        </Col>
      </Row>

      <h3 className="mb-3">Related Restaurants & Cultural Connections</h3>
      <Row>
        <Col md={4} className="mb-4">
          <Card>
            <Card.Img variant="top" src={restaurant.relatedDish.image} alt={restaurant.relatedDish.title} />
            <Card.Body>
              <Card.Title>{restaurant.relatedDish.title}</Card.Title>
              <Card.Text><strong>Cuisine:</strong> {restaurant.relatedDish.cuisine}</Card.Text>
              <Card.Text><strong>Ingredients:</strong> {restaurant.relatedDish.ingredients}</Card.Text>
              <Card.Text><strong>Type:</strong> {restaurant.relatedDish.type}</Card.Text>
              <Card.Text><strong>Significance:</strong> {restaurant.relatedDish.significance}</Card.Text>
              <Link to={restaurant.relatedDish.to} className="btn btn-primary">Learn More</Link>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4} className="mb-4">
          <Card>
            <Card.Img variant="top" src={restaurant.relatedCulture.image} alt={restaurant.relatedCulture.title} />
            <Card.Body>
              <Card.Title>{restaurant.relatedCulture.title}</Card.Title>
              <Card.Text><strong>Region:</strong> {restaurant.relatedCulture.region}</Card.Text>
              <Card.Text><strong>Texas Migration:</strong> {restaurant.relatedCulture.migration}</Card.Text>
              <Card.Text><strong>Primary Religion:</strong> {restaurant.relatedCulture.religion}</Card.Text>
              <Card.Text><strong>Restaurants:</strong> {restaurant.relatedCulture.restaurants}</Card.Text>
              <Link to={restaurant.relatedCulture.to} className="btn btn-primary">Learn More</Link>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <div className="mt-4 d-flex justify-content-center">
        <Link to="/restaurants" className="btn btn-secondary">Back to Restaurants</Link>
      </div>
    </Container>
  );
}

export default RestaurantDetailPage;