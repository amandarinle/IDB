import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap";
import { fetchMealByName } from "../api";

const dishes = {
  "1": {
    name: "Chilaquiles",
    mealQuery: "Chilaquiles",
    description:
      "Chilaquiles are a traditional Mexican breakfast dish made from lightly fried corn tortillas simmered in salsa and topped with cheese, cream, and sometimes eggs or shredded chicken.",
    images: ["/Photos/chilaquiles.jpg", "/Photos/chilaquiles2.jpg", "/Photos/chilaquiles3.jpg"],
    video: "https://www.youtube.com/embed/MpOBf4K_2KA",
    recipe: "https://www.allrecipes.com/recipe/45729/chilaquiles-ii/",
    restaurant: {
      title: "Eldorado Cafe",
      image: "/Photos/restaurant3.png",
      city: "Austin, TX",
      cuisine: "Mexican, Tex-Mex",
      year: "1978",
      heritage: "Mexican-American fusion",
      to: "/restaurants/3"
    },
    culture: {
      title: "Mexican",
      image: "/Photos/Flag_of_Mexico.jpg",
      region: "Mexico",
      migration: "1900s–present",
      religion: "Catholicism",
      restaurants: "1",
      to: "/cultures/1"
    }
  },
  "2": {
    name: "Shiro Wat",
    mealQuery: "Shiro",
    description:
      "Shiro Wat is a traditional Ethiopian stew made primarily from powdered chickpeas or broad beans, seasoned with a rich blend of spices including berbere.",
    images: ["/Photos/shiro.jpg", "/Photos/chickpeas.JPG", "/Photos/shirowat.jpg"],
    video: "https://www.youtube.com/embed/jPnQQR1Aogc",
    recipe: "https://urbanfarmie.com/shiro-wat/",
    restaurant: {
      title: "Yenat Guada Ethiopian Cuisine",
      image: "/Photos/restaurant2.png",
      city: "Dallas, TX",
      cuisine: "Ethiopian",
      year: "2002",
      heritage: "Ethiopian, authentic spices",
      to: "/restaurants/2"
    },
    culture: {
      title: "Ethiopian",
      image: "/Photos/Flag_of_Ethiopia.jpg",
      region: "East Africa",
      migration: "1980s–present",
      religion: "Orthodox Christianity",
      restaurants: "1",
      to: "/cultures/2"
    }
  },
  "3": {
    name: "Bun Bo Hue",
    mealQuery: "Bun Bo Hue",
    description:
      "Bun Bo Hue is a flavorful Vietnamese noodle soup originating from the city of Huế. Known for its spicy, aromatic broth made with lemongrass, shrimp paste, and chili, it combines tender beef and pork with thick rice noodles.",
    images: ["/Photos/bunbohue.jpg", "/Photos/makingbun.jpg", "/Photos/bunbohue2.jpg"],
    video: "https://www.youtube.com/embed/GRDGAH4lObg",
    recipe: "https://www.hungryhuy.com/bun-bo-hue-recipe/",
    restaurant: {
      title: "Quan Ba Ky",
      image: "/Photos/restaurant1.png",
      city: "Houston, TX",
      cuisine: "Vietnamese, Seafood",
      year: "1985",
      heritage: "Vietnamese, family-run",
      to: "/restaurants/1"
    },
    culture: {
      title: "Vietnamese",
      image: "/Photos/Flag_of_Vietnam.jpg",
      region: "Southeast Asia",
      migration: "Post-1975",
      religion: "Buddhism",
      restaurants: "1",
      to: "/cultures/3"
    }
  }
};

function DishDetailPage() {
  const { id } = useParams();
  const dish = dishes[id];
  const [mealData, setMealData] = useState(null);

  useEffect(() => {
    if (!dish) return;

    async function loadMealData() {
      try {
        const meal = await fetchMealByName(dish.mealQuery);
        setMealData(meal);
      } catch (error) {
        console.error("Failed to load meal data:", error);
      }
    }

    loadMealData();
  }, [dish]);

  if (!dish) {
    return (
      <Container className="mt-5">
        <h1>Dish not found</h1>
      </Container>
    );
  }

  return (
    <Container className="mt-5">
      <h1 className="text-center mb-4">{dish.name}</h1>

      <p className="mb-4 text-center">{dish.description}</p>

      <Row className="mb-5">
        <Col md={6} className="mb-3 d-flex flex-column">
          <h5 className="mb-3">Traditional Presentation</h5>
          <img src={dish.images[0]} className="img-fluid mb-3" alt={dish.name} />
          <img src={dish.images[1]} className="img-fluid mb-3" alt={`${dish.name} prep`} />

          {mealData?.strMealThumb && (
            <>
              <h5 className="mb-3">MealDB Image</h5>
              <img
                src={mealData.strMealThumb}
                className="img-fluid mb-3"
                alt={`${dish.name} from MealDB`}
              />
            </>
          )}
        </Col>

        <Col md={6} className="mb-3">
          <h5>Cooking Video</h5>
          <iframe
            className="w-100"
            src={dish.video}
            style={{ height: "500px", border: "none" }}
            title={`${dish.name} Cooking Video`}
            allowFullScreen
          />

          <img
            src={dish.images[2]}
            className="img-fluid mb-3 mt-3"
            alt={`${dish.name} ingredients`}
          />

          <h5>Recipe</h5>
          <a href={dish.recipe} className="btn btn-primary" target="_blank" rel="noreferrer">
            View Online Recipe
          </a>
        </Col>
      </Row>

      {mealData?.strInstructions && (
        <section className="mb-5">
          <h3 className="mb-3">Live Dish Info</h3>
          <Row>
            <Col md={12}>
              <h5>TheMealDB Instructions</h5>
              <p>{mealData.strInstructions}</p>

              {mealData?.strYoutube && (
                <a
                  href={mealData.strYoutube}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-primary mt-2"
                >
                  View MealDB Video
                </a>
              )}
            </Col>
          </Row>
        </section>
      )}

      <h3 className="mb-3">Related Restaurants & Cultural Connections</h3>
      <Row>
        <Col md={4} className="mb-4">
          <Card>
            <Card.Img variant="top" src={dish.restaurant.image} alt={dish.restaurant.title} />
            <Card.Body>
              <Card.Title>{dish.restaurant.title}</Card.Title>
              <Card.Text><strong>City:</strong> {dish.restaurant.city}</Card.Text>
              <Card.Text><strong>Cuisine:</strong> {dish.restaurant.cuisine}</Card.Text>
              <Card.Text><strong>Year Founded:</strong> {dish.restaurant.year}</Card.Text>
              <Card.Text><strong>Heritage:</strong> {dish.restaurant.heritage}</Card.Text>
              <Link to={dish.restaurant.to} className="btn btn-primary">Learn More</Link>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4} className="mb-4">
          <Card>
            <Card.Img variant="top" src={dish.culture.image} alt={dish.culture.title} />
            <Card.Body>
              <Card.Title>{dish.culture.title}</Card.Title>
              <Card.Text><strong>Region:</strong> {dish.culture.region}</Card.Text>
              <Card.Text><strong>Texas Migration:</strong> {dish.culture.migration}</Card.Text>
              <Card.Text><strong>Primary Religion:</strong> {dish.culture.religion}</Card.Text>
              <Card.Text><strong>Restaurants:</strong> {dish.culture.restaurants}</Card.Text>
              <Link to={dish.culture.to} className="btn btn-primary">Learn More</Link>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default DishDetailPage;