import { Container, Row, Col, Card } from "react-bootstrap";

function AboutPage() {
  return (
    <Container className="py-5">
      <section className="mb-5">
        <h1 className="mb-3">About DiverseDishes</h1>
        <p>
          DiverseDishes is an IMDB-style discovery platform that highlights minority-owned restaurants, cultural heritage stories, and signature dishes across Texas.
        </p>
        <p>
          Our goal is to promote civic engagement by making underrepresented food communities more visible and accessible.
        </p>
        <p>
          DiverseDishes is designed for students, local residents, tourists, educators, and curious food lovers who want more than a menu.
        </p>
      </section>

      <section className="mb-5">
        <h2 className="mb-3">Team Members</h2>
        <Row className="g-4">
          <Col md={6} lg={3}>
            <Card className="h-100">
              <Card.Img variant="top" src="/Photos/Amenda%20Le.jpeg" alt="Amanda Le" />
              <Card.Body>
                <Card.Title>Amanda Le</Card.Title>
                <p><strong>Bio:</strong> Hi, I'm Amanda, and am from Houston TX. I'm a sophomore CS major.</p>
                <p><strong>Major responsibilities:</strong></p>
                <ul>
                  <li>Create the Cultural Heritage model and instance pages.</li>
                  <li>Create the Dishes model and instance pages.</li>
                  <li>Implement shared group-wide CSS styling.</li>
                  <li>Write the technical report.</li>
                </ul>
                <p><strong>Commits:</strong> 0</p>
                <p><strong>Issues:</strong> 0</p>
                <p><strong>Unit Tests:</strong> 0</p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6} lg={3}>
            <Card className="h-100">
              <Card.Img variant="top" src="/Photos/Yisu%20Li.jpg" alt="Yisu Li" />
              <Card.Body>
                <Card.Title>Yisu Li</Card.Title>
                <p><strong>Bio:</strong> Hi! I'm Yisu Li, and I'm from China. I'm a junior majoring in Computer Science.</p>
                <p><strong>Major responsibilities:</strong></p>
                <ul>
                  <li>Build and maintain the About page.</li>
                  <li>Deploy and monitor the production website.</li>
                  <li>Build pipeline CI/CD for auto web deployment.</li>
                </ul>
                <p><strong>Commits:</strong> 0</p>
                <p><strong>Issues:</strong> 0</p>
                <p><strong>Unit Tests:</strong> 0</p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6} lg={3}>
            <Card className="h-100">
              <Card.Img variant="top" src="/Photos/Manushri%20Malkapurapu.jpeg" alt="Manushri Malkapurapu" />
              <Card.Body>
                <Card.Title>Manushri Malkapurapu</Card.Title>
                <p><strong>Bio:</strong> Hi, I'm Manu from Dallas, TX. I'm a sophomore CSB and Finance major.</p>
                <p><strong>Major responsibilities:</strong></p>
                <ul>
                  <li>Create the Restaurant model page and instance pages.</li>
                </ul>
                <p><strong>Commits:</strong> 0</p>
                <p><strong>Issues:</strong> 0</p>
                <p><strong>Unit Tests:</strong> 0</p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6} lg={3}>
            <Card className="h-100">
              <Card.Img variant="top" src="/Photos/David%20Robertson.JPG" alt="David Robertson" />
              <Card.Body>
                <Card.Title>David Robertson</Card.Title>
                <p><strong>Bio:</strong> Hello, I'm David. I am a junior CS major from Houston, Texas.</p>
                <p><strong>Major responsibilities:</strong></p>
                <ul>
                  <li>Create the Splash page.</li>
                  <li>Write the AI report.</li>
                </ul>
                <p><strong>Commits:</strong> 0</p>
                <p><strong>Issues:</strong> 0</p>
                <p><strong>Unit Tests:</strong> 0</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </section>

      <section className="mb-5">
        <h2 className="mb-3">Project Stats</h2>
        <Row className="g-3">
          <Col md={4}>
            <Card className="h-100">
              <Card.Body>
                <h3 className="h6 text-uppercase">Total commits</h3>
                <p className="display-6 mb-0">0</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100">
              <Card.Body>
                <h3 className="h6 text-uppercase">Total issues</h3>
                <p className="display-6 mb-0">0</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100">
              <Card.Body>
                <h3 className="h6 text-uppercase">Total unit tests</h3>
                <p className="display-6 mb-0">0</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </section>

      <section className="mb-5">
        <h2 className="mb-3">Data Sources and Scraping Methods</h2>
        <div className="table-responsive">
          <table className="table table-striped table-bordered align-middle bg-white">
            <thead className="table-dark">
              <tr>
                <th>Source</th>
                <th>Type</th>
                <th>Link</th>
                <th>How We Scraped</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Yelp API</td>
                <td>REST API</td>
                <td><a href="https://docs.developer.yelp.com/docs/places-intro" target="_blank" rel="noreferrer">Yelp</a></td>
                <td>Queried business search endpoints with cuisine and Texas city filters, then parsed JSON fields into restaurant attributes.</td>
              </tr>
              <tr>
                <td>Wikipedia API</td>
                <td>REST API</td>
                <td><a href="https://www.mediawiki.org/wiki/API:Main_page" target="_blank" rel="noreferrer">Wikipedia</a></td>
                <td>Queried the Wikipedia API to retrieve article summaries, images, and additional cultural context.</td>
              </tr>
              <tr>
                <td>Google Maps</td>
                <td>Embedded Map Service</td>
                <td><a href="https://www.google.com/maps" target="_blank" rel="noreferrer">Google Maps</a></td>
                <td>Embedded interactive maps using Google Maps embed links.</td>
              </tr>
              <tr>
                <td>YouTube</td>
                <td>Embedded Media</td>
                <td><a href="https://www.youtube.com/" target="_blank" rel="noreferrer">YouTube</a></td>
                <td>Embedded publicly available cooking videos using YouTube iframe links.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-5">
        <h2 className="mb-3">Tools and Usage</h2>
        <Row className="g-3">
          <Col md={6}>
            <Card className="h-100">
              <Card.Body>
                <h3 className="h5 card-title">Required Tools</h3>
                <ul className="mb-0">
                  <li className="mb-3"><strong>GitLab Issues:</strong><br />Tracked customer stories, tasks, and bug tickets.</li>
                  <li className="mb-3"><strong>Postman:</strong><br />Designed and tested RESTful API endpoints and sample responses.</li>
                  <li className="mb-3"><strong>Discord:</strong><br />Coordinated team communication, sprint updates, and blockers.</li>
                  <li className="mb-3"><strong>Bootstrap 5:</strong><br />Built responsive layouts and reusable UI components.</li>
                  <li className="mb-3"><strong>AWS:</strong><br />Hosted and served the static website with HTTPS support.</li>
                  <li className="mb-3"><strong>Namecheap:</strong><br />Configured and managed a custom domain.</li>
                  <li><strong>Grammarly:</strong><br />Drafted and polished the technical report.</li>
                </ul>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <Card className="h-100">
              <Card.Body>
                <h3 className="h5 card-title">Other Tools</h3>
                <ul className="mb-0">
                  <li className="mb-3"><strong>GitLab REST API:</strong><br />Fetched commits and issues for About page statistics.</li>
                  <li className="mb-3"><strong>Node.js Test Runner:</strong><br />Ran JavaScript unit tests.</li>
                  <li className="mb-3"><strong>Python HTTP Server:</strong><br />Served local static pages for testing.</li>
                  <li className="mb-3"><strong>ChatGPT:</strong><br />Used for debugging help and conceptual clarification.</li>
                  <li className="mb-3"><strong>Google Maps:</strong><br />Embedded map locations for model instances.</li>
                  <li className="mb-3"><strong>YouTube:</strong><br />Embedded videos for visual storytelling.</li>
                  <li><strong>Messages:</strong><br />Used for quick coordination and updates.</li>
                </ul>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </section>

      <section>
        <h2 className="mb-3">Project Links</h2>
        <ul className="list-group">
          <li className="list-group-item d-flex flex-wrap justify-content-between align-items-center gap-2">
            <span>GitLab Repository</span>
            <a href="https://gitlab.com/amandaxle2024/cs373-spring-2025-53380_10" target="_blank" rel="noreferrer">
              https://gitlab.com/amandaxle2024/cs373-spring-2025-53380_10
            </a>
          </li>
          <li className="list-group-item d-flex flex-wrap justify-content-between align-items-center gap-2">
            <span>Postman API Collection</span>
            <a href="https://diversedishes.postman.co" target="_blank" rel="noreferrer">
              https://diversedishes.postman.co
            </a>
          </li>
        </ul>
      </section>
    </Container>
  );
}

export default AboutPage;