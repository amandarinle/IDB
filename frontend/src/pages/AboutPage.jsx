import { useEffect, useState } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import {
  aggregateCommitCountsFromMain,
  aggregateIssueCountsByUsername,
  aggregateUnitTestCountsFromBlameFiles,
  fetchAllPages,
  fetchUnitTestBlameFiles,
  sumCounts
} from "../lib/aboutStats";

const GITLAB_PROJECT_PATH = "amandaxle2024%2Fcs373-spring-2025-53380_10";
const GITLAB_API_BASE = `https://gitlab.com/api/v4/projects/${GITLAB_PROJECT_PATH}`;

const members = [
  {
    name: "Amanda Le",
    key: "amanda-le",
    username: "amandaxle2024",
    aliases: ["amandarinle", "Amanda Le"],
    testFilePath: "tests/amanda_tests.mjs",
    photo: "/Photos/Amenda%20Le.jpeg",
    bio: "Hi, I'm Amanda, and I am from Houston TX. I'm a sophomore CS major, and in my free time I like to run and watch movies.",
    responsibilities: [
      "Set up the backend deployment environment on AWS.",
      "Containerized the backend using Docker for consistent deployment.",
      "Worked on connecting the backend API to the frontend.",
      "Tested backend endpoints in the deployed environment.",
      "Created a global search page",
      "Added frontend and selenium tests",
      "Updated instance pages",
      "Created User Stories for Phase 3"
    ]
  },
  {
    name: "Yisu Li",
    key: "yisu-li",
    username: "BallmanLI",
    aliases: ["wscsnan", "YisuLI", "Yisu Li"],
    testFilePath: "tests/yisu_tests.mjs",
    photo: "/Photos/Yisu%20Li.jpg",
    bio: "Hi! I'm Yisu Li, and I'm from China. I'm a junior majoring in Computer Science. In my spare time, I love playing table tennis and badminton.",
    responsibilities: [
      "Design the database schema based on project entities and relationships.",
      "Implement SQLAlchemy models for each entity.",
      "Ensure models match the API endpoints required.",
      "Build pipeline CI/CD for auto web deployment.",
      "Implemented filter, search, and sort to all model pages"
    ]
  },
  {
    name: "Manushri Malkapurapu",
    key: "manushri-malkapurapu",
    username: "manushribm",
    aliases: ["Manushri Malkapurapu"],
    testFilePath: "tests/manushri_tests.mjs",
    photo: "/Photos/Manushri%20Malkapurapu.jpeg",
    bio: "Hi, I'm Manu from Dallas, TX. I'm a sophomore CSB and Finance major, and love working out, watching movies, and going to concerts!",
    responsibilities: [
      "Developed the React frontend interface for the application.",
      "Implemented components and pages that display data from the backend.",
      "Worked on technical documentation for the project setup and architecture.",
      "Ensured frontend structure supports API integration.",
      "Created Technical and AI reports for phase 3",
      "Added an ingredient filter"
    ]
  },
  {
    name: "David Robertson",
    key: "david-robertson",
    username: "davidrob",
    aliases: ["Mark Robertson", "David Robertson"],
    testFilePath: "tests/david_tests.mjs",
    photo: "/Photos/David%20Robertson.JPG",
    bio: "Hello, I'm David. I am a junior CS major from Houston, Texas. I enjoy martial arts, hiking, and snowboarding.",
    responsibilities: [
      "Created the Postman API collection documenting the backend endpoints.",
      "Implemented specific user stories through backend endpoints.",
      "Verified API functionality using Postman tests and manual testing.",
      "Created GUI tests to validate frontend integration.",
      "Added a repository architecture section to about page, with backend and frontend overviews",
      "Created UML and DB diagrams",
      "Added search/filter/sort Postman endpoints."
    ]
  }
];

function AboutPage() {
  const [commitCounts, setCommitCounts] = useState({});
  const [issueCounts, setIssueCounts] = useState({});
  const [testCounts, setTestCounts] = useState({});
  const [totalIssues, setTotalIssues] = useState(0);

  useEffect(() => {
    async function loadUnitTestStats() {
      try {
        const blameFiles = await fetchUnitTestBlameFiles(GITLAB_PROJECT_PATH);
        setTestCounts(aggregateUnitTestCountsFromBlameFiles(blameFiles, members));
      } catch (error) {
        console.error("Failed to load unit test stats:", error);
      }
    }

    async function loadGitLabStats() {
      try {
        const [commits, issues] = await Promise.all([
          fetchAllPages(`${GITLAB_API_BASE}/repository/commits?ref_name=main`),
          fetchAllPages(`${GITLAB_API_BASE}/issues?state=all`)
        ]);

        const commitsByMember = aggregateCommitCountsFromMain(commits, members);
        const issuesByMember = aggregateIssueCountsByUsername(issues, members);
        setCommitCounts(commitsByMember);
        setIssueCounts(issuesByMember);
        setTotalIssues(issues.length);
      } catch (error) {
        console.error("Failed to load GitLab stats:", error);
      }
    }

    loadUnitTestStats();
    loadGitLabStats();
  }, []);

  const totals = {
    commits: sumCounts(commitCounts),
    issues: sumCounts(issueCounts),
    tests: sumCounts(testCounts)
  };

  return (
    <Container className="py-5">
      <section className="mb-5">
        <h1 className="mb-3">About DiverseDishes</h1>
        <p className="mb-2">
          DiverseDishes is an IMDB-style discovery platform that highlights minority-owned restaurants, cultural heritage stories, and signature dishes across Texas.
        </p>
        <p className="mb-2">
          Our goal is to promote civic engagement by making underrepresented food communities more visible and accessible.
        </p>
        <p className="mb-0">
          DiverseDishes is designed for students, local residents, tourists, educators, and curious food lovers who want more than a menu.
        </p>
      </section>

      <section className="mb-5">
        <h2 className="mb-3">Team Members</h2>
        <Row className="g-4">
          {members.map((member) => (
            <Col md={6} lg={3} key={member.key}>
              <Card className="h-100">
                <Card.Img variant="top" src={member.photo} alt={member.name} />
                <Card.Body className="d-flex flex-column">
                  <Card.Title>{member.name}</Card.Title>
                  <p><strong>Bio:</strong><br />{member.bio}</p>
                  <p><strong>Major responsibilities:</strong></p>
                  <ul>
                    {member.responsibilities.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>

                  <div className="mt-auto">
                    <p><strong>Commits:</strong> {commitCounts[member.key] ?? 0}</p>
                    <p><strong>Issues:</strong> {issueCounts[member.key] ?? 0}</p>
                    <p><strong>Unit Tests:</strong> {testCounts[member.key] ?? 0}</p>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </section>

      <section className="mb-5">
        <h2 className="mb-3">Project Stats</h2>
        <Row className="g-3">
          <Col md={4}>
            <Card className="h-100">
              <Card.Body>
                <h3 className="h6 text-uppercase">Total commits</h3>
                <p className="display-6 mb-0">{totals.commits}</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100">
              <Card.Body>
                <h3 className="h6 text-uppercase">Total issues</h3>
                <p className="display-6 mb-0">{totalIssues}</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100">
              <Card.Body>
                <h3 className="h6 text-uppercase">Total unit tests</h3>
                <p className="display-6 mb-0">{totals.tests}</p>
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
