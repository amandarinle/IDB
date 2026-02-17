const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.static(path.join(__dirname, "/")));

const API_KEY = process.env.YELP_API_KEY;

const restaurants = [
  {
    name: "Quan Ba Ky",
    location: "Houston, TX",
    year_founded: 1985,
    heritage: "Vietnamese, family-run",
    menu_img: "menu_images/restaurant1_menu.png"
  },
  {
    name: "Yenat Guada Ethiopian Cuisine",
    location: "Dallas, TX",
    year_founded: 2002,
    heritage: "Ethiopian, authentic spices",
    menu_img: "menu_images/restaurant2_menu.png"
  },
  {
    name: "Eldorado Cafe",
    location: "Austin, TX",
    year_founded: 1978,
    heritage: "Mexican-American fusion",
    menu_img: "menu_images/restaurant3_menu.png"
  }
];

app.get("/api/restaurants", async (req, res) => {
  try {
    const promises = restaurants.map(r =>
      fetch(
        `https://api.yelp.com/v3/businesses/search?term=${encodeURIComponent(r.name)}&location=${encodeURIComponent(r.location)}&limit=1`,
        { headers: { Authorization: `Bearer ${API_KEY}` } }
      ).then(resp => resp.json())
    );

    const results = await Promise.all(promises);

    const data = results.map((r, i) => {
      if (!r.businesses || r.businesses.length === 0) return null;
      const biz = r.businesses[0];
      return {
        id: biz.id,
        name: biz.name,
        categories: biz.categories,
        location: biz.location,
        coordinates: biz.coordinates,
        image_url: biz.image_url,
        rating: biz.rating,
        year_founded: restaurants[i].year_founded,
        heritage: restaurants[i].heritage,
        menu_img: restaurants[i].menu_img
      };
    }).filter(Boolean);

    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Yelp API error" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
