import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AppNavbar from "./components/Navbar";
import SplashPage from "./pages/SplashPage";
import RestaurantsPage from "./pages/RestaurantsPage";
import RestaurantDetailPage from "./pages/RestaurantDetailPage";
import CulturesPage from "./pages/CulturesPage";
import CultureDetailPage from "./pages/CultureDetailPage";
import DishesPage from "./pages/DishesPage";
import DishDetailPage from "./pages/DishDetailPage";
import AboutPage from "./pages/AboutPage";
import SearchPage from "./pages/SearchPage";

function App() {
  return (
    <Router>
      <AppNavbar />
      <Routes>
        <Route path="/" element={<SplashPage />} />
        <Route path="/restaurants" element={<RestaurantsPage />} />
        <Route path="/restaurants/:id" element={<RestaurantDetailPage />} />
        <Route path="/cultures" element={<CulturesPage />} />
        <Route path="/cultures/:id" element={<CultureDetailPage />} />
        <Route path="/dishes" element={<DishesPage />} />
        <Route path="/dishes/:id" element={<DishDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/search" element={<SearchPage />} />
      </Routes>
    </Router>
  );
}

export default App;