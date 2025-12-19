import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./cssfile/Navbar.css";

export default function Navbar({ isTopMessageVisible }) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const handleNavClick = (path) => {
    navigate(path);
    // if you want to scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      className={
        `navbar ${isTopMessageVisible ? "with-top-message" : "no-top-message"}`
      }
    >
      <div className="logo">
        <Link to="/">
          <img
            src="/FACT.png"
            alt="FACT Logo"
            className="logo-img"
          />
        </Link>
      </div>

      <button
        className={`hamburger ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
      >
        {isOpen ? "✖" : "☰"}
      </button>

      <nav
        className={`nav-links ${isOpen ? "active" : ""}`}
        role="navigation"
      >
        <Link to="/Services" onClick={() => handleNavClick("/Services")}>Services</Link>
        <Link to="/Product" onClick={() => handleNavClick("/Product")}>Product</Link>
        <Link to="/Pricing" onClick={() => handleNavClick("/Pricing")}>Pricing Plans</Link>
        <Link to="/Solutions" onClick={() => handleNavClick("/Solutions")}>Solutions</Link>
        <Link to="/Contact" onClick={() => handleNavClick("/Contact")}>Contact Us</Link>
      </nav>

          <div className="nav-buttons">
  <button
    onClick={() => handleNavClick("/signin")}
    className="btn-outline btn-signin"
  >
    Sign In
  </button>
  <button
    onClick={() => handleNavClick("/contact")}
    className="btn-primary btn-talk"
  >
    Let’s Talk
  </button>
</div>

    </header>
  );
}
