import React, { useState } from "react";
import { Link } from "react-router-dom"; 
import "./cssfile/Footer.css";

const Social = ({ label, children, href = "#" }) => (
  <a className="social" href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

export default function Footer() {
  const [toast, setToast] = useState({ message: "", type: "" });

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast({ message: "", type: "" });
    }, 3000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const firstName = form.firstName.value.trim();
    const lastName = form.lastName.value.trim();
    const phone = form.phone.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone)) {
      showToast("⚠️ Phone number must be exactly 10 digits.", "error");
      return;
    }

    showToast("✅ Form submitted successfully!", "success");
    form.reset();
  };

  // Get current year dynamically
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container">

        {/* COL 1 — About + Address + Social */}
        <div className="footer__col footer__about">
          <Link to="/">
            <img src="/FACT1.png" alt="FACT logo" className="footer__logo" />
          </Link>
          <h4 className="footer__title">Our Office</h4>
          <address className="muted">
            Near. Kalupur Bank Village : Bopal (CT), Taluka : Daskroi, District : Ahmedabad, Gujarat 380058
          </address>

          <div className="footer__socials">
            <Social label="LinkedIn" href="https://linkedin.com">in</Social>
            <Social label="X (Twitter)" href="https://twitter.com">X</Social>
            <Social label="Facebook" href="https://facebook.com">f</Social>
            <Social label="Instagram" href="https://instagram.com">◎</Social>
          </div>
        </div>

        {/* COL 2 — Company */}
        <div className="footer__col">
          <h4 className="footer__title">
            <a href="/Contact">Company</a>
          </h4>
          <ul className="footer__links">
            <li>About Us</li>
            <li>Careers</li>
          </ul>
        </div>

        {/* COL 3 — Services */}
        <div className="footer__col">
          <h4 className="footer__title">
            <a href="/Services">Our Services</a>
          </h4>
          <ul className="footer__links">
            <li>Web Development</li>
            <li>CMS Development</li>
            <li>Ecommerce Development</li>
            <li>API Development</li>
            <li>Mobile App Development</li>
            <li>Native App Development</li>
          </ul>
        </div>

        {/* COL 4 — Contact Form */}
        <div className="footer__col footer__contact">
          <h4 className="footer__title accent">Talk To Our Experts</h4>
          <p className="muted small">
            Reach to us, we will reach you to the solution.
          </p>

          <form className="footer__form" onSubmit={handleSubmit}>
            <div className="row two">
              <input type="text" name="firstName" placeholder="First Name" required />
              <input type="text" name="lastName" placeholder="Last Name" required />
            </div>

            <div className="row two">
              <input type="tel" name="phone" placeholder="Phone Number" required />
              <input type="email" name="email" placeholder="Email" required />
            </div>

            <textarea name="message" rows="3" placeholder="Write your message" required />

            <button type="submit" className="btn btn--primary">Submit</button>
          </form>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {currentYear} All Rights Reserved. Fact Flow Technologies </p>
        <nav className="footer__legal">
          <a href="/Terms">Terms of Use</a>
          <span className="sep">|</span>
          <a href="/Privacy">Privacy Policy</a>
        </nav>
      </div>

      {toast.message && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}
    </footer>
  );
}
