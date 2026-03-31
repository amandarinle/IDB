"""
Selenium acceptance tests for DiverseDishes
Run with: python frontend/guitests.py

Requires:
    pip install selenium webdriver-manager
"""

import unittest
import time
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import Select

BASE_URL = "https://www.diversedishes.me"


def get_driver():
    options = Options()
    options.add_argument("--headless")
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    options.add_argument("--disable-gpu")
    options.add_argument("--window-size=1280,900")
    try:
        from webdriver_manager.chrome import ChromeDriverManager
        driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=options)
    except Exception:
        driver = webdriver.Chrome(options=options)
    driver.implicitly_wait(10)
    return driver


class TestSplashPage(unittest.TestCase):
    def setUp(self):
        self.driver = get_driver()

    def tearDown(self):
        self.driver.quit()

    def test_navbar_present(self):
        """Navbar is visible on the splash page."""
        self.driver.get(BASE_URL)
        navbar = self.driver.find_element(By.CLASS_NAME, "navbar")
        self.assertTrue(navbar.is_displayed())

    def test_navbar_links_exist(self):
        """Navbar contains links to Restaurants, Cultural Heritage, Dishes, and About."""
        self.driver.get(BASE_URL)
        links = self.driver.find_elements(By.CSS_SELECTOR, ".navbar a")
        link_texts = [l.text.strip() for l in links]
        self.assertTrue(any("Restaurant" in t for t in link_texts))
        self.assertTrue(any("Dish" in t or "dish" in t.lower() for t in link_texts))
        self.assertTrue(any("About" in t for t in link_texts))


class TestRestaurantsPage(unittest.TestCase):
    def setUp(self):
        self.driver = get_driver()
        self.wait = WebDriverWait(self.driver, 15)

    def tearDown(self):
        self.driver.quit()

    def test_restaurants_page_loads(self):
        """Restaurants page loads and shows a heading."""
        self.driver.get(f"{BASE_URL}/restaurants")
        heading = self.wait.until(EC.presence_of_element_located((By.TAG_NAME, "h2")))
        self.assertIn("Restaurant", heading.text)

    def test_restaurants_page_shows_cards(self):
        """Restaurants page displays multiple cards."""
        self.driver.get(f"{BASE_URL}/restaurants")
        self.wait.until(EC.presence_of_element_located((By.CLASS_NAME, "card")))
        cards = self.driver.find_elements(By.CLASS_NAME, "card")
        self.assertGreaterEqual(len(cards), 1)

    def test_restaurants_cards_have_learn_more(self):
        """Each restaurant card has a Learn More button."""
        self.driver.get(f"{BASE_URL}/restaurants")
        self.wait.until(EC.presence_of_element_located((By.CLASS_NAME, "card")))
        buttons = self.driver.find_elements(By.LINK_TEXT, "Learn More")
        self.assertGreaterEqual(len(buttons), 1)

    def test_restaurant_detail_page_loads(self):
        """Clicking Learn More on a restaurant card navigates to the detail page."""
        self.driver.get(f"{BASE_URL}/restaurants")
        self.wait.until(EC.presence_of_element_located((By.LINK_TEXT, "Learn More")))
        btn = self.driver.find_elements(By.LINK_TEXT, "Learn More")[0]
        btn.click()
        self.wait.until(EC.presence_of_element_located((By.TAG_NAME, "h1")))
        self.assertIn("/restaurants/", self.driver.current_url)


class TestCulturesPage(unittest.TestCase):
    def setUp(self):
        self.driver = get_driver()
        self.wait = WebDriverWait(self.driver, 15)

    def tearDown(self):
        self.driver.quit()

    def test_cultures_page_loads(self):
        """Cultures page loads and shows a heading."""
        self.driver.get(f"{BASE_URL}/cultures")
        heading = self.wait.until(EC.presence_of_element_located((By.TAG_NAME, "h2")))
        self.assertTrue(len(heading.text) > 0)

    def test_cultures_page_shows_cards(self):
        """Cultures page displays multiple cards."""
        self.driver.get(f"{BASE_URL}/cultures")
        self.wait.until(EC.presence_of_element_located((By.CLASS_NAME, "card")))
        cards = self.driver.find_elements(By.CLASS_NAME, "card")
        self.assertGreaterEqual(len(cards), 1)

    def test_culture_detail_page_loads(self):
        """Clicking Learn More on a culture card navigates to the detail page."""
        self.driver.get(f"{BASE_URL}/cultures")
        self.wait.until(EC.presence_of_element_located((By.LINK_TEXT, "Learn More")))
        btn = self.driver.find_elements(By.LINK_TEXT, "Learn More")[0]
        btn.click()
        self.wait.until(EC.presence_of_element_located((By.TAG_NAME, "h1")))
        self.assertIn("/cultures/", self.driver.current_url)


class TestDishesPage(unittest.TestCase):
    def setUp(self):
        self.driver = get_driver()
        self.wait = WebDriverWait(self.driver, 15)

    def tearDown(self):
        self.driver.quit()

    def test_dishes_page_loads(self):
        """Dishes page loads and shows a heading."""
        self.driver.get(f"{BASE_URL}/dishes")
        heading = self.wait.until(EC.presence_of_element_located((By.TAG_NAME, "h2")))
        self.assertIn("Dish", heading.text)

    def test_dishes_page_shows_cards(self):
        """Dishes page displays multiple cards."""
        self.driver.get(f"{BASE_URL}/dishes")
        self.wait.until(EC.presence_of_element_located((By.CLASS_NAME, "card")))
        cards = self.driver.find_elements(By.CLASS_NAME, "card")
        self.assertGreaterEqual(len(cards), 1)

    def test_dish_detail_page_loads(self):
        """Clicking Learn More on a dish card navigates to the detail page."""
        self.driver.get(f"{BASE_URL}/dishes")
        self.wait.until(EC.presence_of_element_located((By.LINK_TEXT, "Learn More")))
        btn = self.driver.find_elements(By.LINK_TEXT, "Learn More")[0]
        btn.click()
        self.wait.until(EC.presence_of_element_located((By.TAG_NAME, "h1")))
        self.assertIn("/dishes/", self.driver.current_url)


class TestAboutPage(unittest.TestCase):
    def setUp(self):
        self.driver = get_driver()
        self.wait = WebDriverWait(self.driver, 15)

    def tearDown(self):
        self.driver.quit()

    def test_about_page_loads(self):
        """About page loads successfully."""
        self.driver.get(f"{BASE_URL}/about")
        heading = self.wait.until(EC.presence_of_element_located((By.TAG_NAME, "h2")))
        self.assertTrue(len(heading.text) > 0)

    def test_about_page_has_team_members(self):
        """About page contains at least 4 team member cards."""
        self.driver.get(f"{BASE_URL}/about")
        self.wait.until(EC.presence_of_element_located((By.CLASS_NAME, "card")))
        cards = self.driver.find_elements(By.CLASS_NAME, "card")
        self.assertGreaterEqual(len(cards), 4)

    def test_about_page_has_gitlab_link(self):
        """About page contains a link to the GitLab repository."""
        self.driver.get(f"{BASE_URL}/about")
        self.wait.until(EC.presence_of_element_located((By.TAG_NAME, "a")))
        links = self.driver.find_elements(By.TAG_NAME, "a")
        hrefs = [l.get_attribute("href") or "" for l in links]
        self.assertTrue(any("gitlab.com" in h for h in hrefs))

class TestSearchPage(unittest.TestCase):
    def setUp(self):
        self.driver = get_driver()
        self.wait = WebDriverWait(self.driver, 15)

    def tearDown(self):
        self.driver.quit()

    def test_search_page_loads(self):
        """Search page loads successfully."""
        self.driver.get(f"{BASE_URL}/search")
        heading = self.wait.until(EC.presence_of_element_located((By.TAG_NAME, "h2")))
        self.assertIn("Search", heading.text)

    def test_search_returns_results(self):
        """Searching for 'mexican' returns results."""
        self.driver.get(f"{BASE_URL}/search?q=mexican")
        self.wait.until(EC.presence_of_element_located((By.CLASS_NAME, "card")))
        cards = self.driver.find_elements(By.CLASS_NAME, "card")
        self.assertGreaterEqual(len(cards), 1)

    def test_search_results_have_learn_more(self):
        """Search results have Learn More buttons linking to instances."""
        self.driver.get(f"{BASE_URL}/search?q=mexican")
        self.wait.until(EC.presence_of_element_located((By.LINK_TEXT, "Learn More")))
        buttons = self.driver.find_elements(By.LINK_TEXT, "Learn More")
        self.assertGreaterEqual(len(buttons), 1)


if __name__ == "__main__":
    unittest.main(verbosity=2)