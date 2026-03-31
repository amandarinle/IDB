import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

function SplashPage() {
  return (
    <>
      <section className="slideshow-section">
        <div id="slideshowCarousel" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#slideshowCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#slideshowCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#slideshowCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
          </div>

          <div className="carousel-inner">
            <div className="carousel-item active">
              <div
                className="slideshow-slide"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('Photos/Sushi%20chef.png')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="slideshow-content">
                  <h1 className="slideshow-title">Discover Minority-Owned Restaurants</h1>
                  <p className="slideshow-subtitle">Explore authentic cuisines and cultural stories from Texas</p>
                  <Link to="/restaurants" className="btn btn-light btn-lg mt-3">
                    Explore Restaurants
                  </Link>
                </div>
              </div>
            </div>

            <div className="carousel-item">
              <div
                className="slideshow-slide"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('Photos/Ethiopian%20food.png')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="slideshow-content">
                  <h1 className="slideshow-title">Celebrate Cultural Heritage</h1>
                  <p className="slideshow-subtitle">Learn the stories and traditions behind every dish</p>
                  <Link to="/cultures" className="btn btn-light btn-lg mt-3">
                    Discover Heritage
                  </Link>
                </div>
              </div>
            </div>

            <div className="carousel-item">
              <div
                className="slideshow-slide"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('Photos/Lomein.png')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="slideshow-content">
                  <h1 className="slideshow-title">Taste Signature Dishes</h1>
                  <p className="slideshow-subtitle">Find the most iconic dishes that define these cuisines</p>
                  <Link to="/dishes" className="btn btn-light btn-lg mt-3">
                    View Dishes
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <button className="carousel-control-prev" type="button" data-bs-target="#slideshowCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#slideshowCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </section>

      <main className="container py-5">
        <div className="row justify-content-center mb-5">
          <div className="col-lg-8 text-center">
            <h2 className="section-title mb-4">Welcome to DiverseDishes</h2>
            <p className="lead text-muted">
              DiverseDishes celebrates the vibrant food cultures of minority-owned restaurants across Texas.
            </p>
            <p className="text-muted">
              Support local minority-owned businesses, learn cultural heritage through food, and discover your next favorite dish.
            </p>
          </div>
        </div>

        <section className="py-5">
          <div className="text-center">
            <h2 className="mb-5 section-title">Explore Our Content</h2>
          </div>
          <Row>
            <Col md={4} className="mb-4">
              <div className="nav-card">
                <div className="nav-card-icon">🏪</div>
                <h3>Restaurants</h3>
                <p>Discover minority-owned restaurants, their stories, and what makes them unique.</p>
                <Link to="/restaurants" className="btn btn-primary btn-sm">Browse</Link>
              </div>
            </Col>

            <Col md={4} className="mb-4">
              <div className="nav-card">
                <div className="nav-card-icon">🎭</div>
                <h3>Cultural Heritage</h3>
                <p>Learn about the cultural roots, traditions, and historical significance of diverse cuisines.</p>
                <Link to="/cultures" className="btn btn-primary btn-sm">Learn</Link>
              </div>
            </Col>

            <Col md={4} className="mb-4">
              <div className="nav-card">
                <div className="nav-card-icon">🍽️</div>
                <h3>Signature Dishes</h3>
                <p>Explore the most iconic dishes that represent these culinary traditions.</p>
                <Link to="/dishes" className="btn btn-primary btn-sm">Discover</Link>
              </div>
            </Col>
          </Row>
        </section>

        <section className="py-5 text-center">
          <p className="text-muted mb-3">Meet our team and discover the data and tools behind our mission</p>
          <Link to="/about" className="btn btn-primary btn-sm">About Us</Link>
        </section>
      </main>
    </>
  );
}

export default SplashPage;