import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import TopMessageBar from "./components/TopMessageBar";
import BottomMessageBar from "./components/BottomMessageBar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./pages/Hero";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import Services from "./pages/Services";
import Pricing from "./pages/Pricing";
import Contact from "./pages/Contact";
import Product from "./pages/Product";
import Solutions from "./pages/Solutions";
import "./App.css";

function App() {
  const location = useLocation();
  const [isTopMessageVisible, setIsTopMessageVisible] = useState(false);

  useEffect(() => {
    // Only show the top message bar when at Home Page ("/")
    if (location.pathname === "/") {
      setIsTopMessageVisible(true);
    } else {
      setIsTopMessageVisible(false);
    }
  }, [location.pathname]);

  const handleCloseTopMessage = () => {
    setIsTopMessageVisible(false);
  };

  return (
    <div>
      {isTopMessageVisible && (
        <TopMessageBar onClose={handleCloseTopMessage} />
      )}

      <Navbar isTopMessageVisible={isTopMessageVisible} />

      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/Terms" element={<Terms />} />
        <Route path="/Privacy" element={<Privacy />} />
        <Route path="/Services" element={<Services />} />
        <Route path="/Pricing" element={<Pricing />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Product" element={<Product />} />
        <Route path="/Solutions" element={<Solutions />} />
      </Routes>

      <Footer />
      <BottomMessageBar />
    </div>
  );
}

export default App;
