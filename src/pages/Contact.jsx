import React, { useState } from "react";
import "./pagescss/Contact.css";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";

export default function Contact() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [toast, setToast] = useState({ message: "", type: "" });

  const correctCaptcha = "32"; // 4 * 8

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast({ message: "", type: "" });
    }, 3000); // Hide after 3 seconds
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone)) {
      showToast("⚠️ Phone number must be exactly 10 digits.", "error");
      return;
    }

    if (captchaAnswer.trim() !== correctCaptcha) {
      showToast("⚠️ Incorrect captcha answer. Please try again.", "error");
      return;
    }

    showToast("✅ Form submitted successfully!", "success");

    setFirstName("");
    setLastName("");
    setPhone("");
    setEmail("");
    setAdditionalInfo("");
    setCaptchaAnswer("");
  };

  return (
    <div className="contact-container">
      
      {/* Header */}
      <div className="contact-header">
        <h1>Let’s Get Started</h1>
        <p>
          Get in touch with <span>Fact Flow Technologies</span> and let’s talk
        </p>
      </div>

      <div className="contact-grid">

        {/* Left Info */}
        <div className="contact-info">
          <div className="info-card">
            <div className="info-title">
              <FaMapMarkerAlt className="icon" />
              <h3>Office Address</h3>
            </div>
            <p>
              Near Kalupur Bank Village: Bopal (CT), Taluka: Daskroi, District: Ahmedabad, Gujarat 380058
            </p>
            <a href="https://maps.google.com" target="_blank" rel="noreferrer">
              Get Directions
            </a>
          </div>

          <div className="info-card">
            <div className="info-title">
              <FaClock className="icon" />
              <h3>Business Hours</h3>
            </div>
            <p>Monday to Saturday: 10:00 AM – 07:00 PM</p>
          </div>

          <div className="info-card">
            <div className="info-title">
              <span className="icon phone-icon">📞</span>
              <h3>Phone</h3>
            </div>
            <p>
              Career Inquiry:{" "}
              <a href="tel:+918347958150" className="highlight">
                +91 83479 58150
              </a>
            </p>
            <p>
              Sales Inquiry:{" "}
              <a href="tel:+918347958150" className="highlight">
                +91 83479 58150
              </a>
            </p>

            <div className="info-title mt-10">
              <FaEnvelope className="icon" />
              <h3>Email</h3>
            </div>
            <p>
              Career:{" "}
              <a href="mailto:support@fact-flow.in" className="highlight">
                support@fact-flow.in
              </a>
            </p>
            <p>
              Sales:{" "}
              <a href="mailto:factflowit@gmail.com" className="highlight">
                factflowit@gmail.com
              </a>
            </p>
          </div>
        </div>

        {/* Contact Form */}
         <div className="contact-form">
      <h3>Contact Form</h3>

      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <input
            type="text"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </div>

        <div className="form-row">
          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <textarea
          placeholder="Additional Information"
          value={additionalInfo}
          onChange={(e) => setAdditionalInfo(e.target.value)}
        />

        <div className="captcha-row">
          <div className="captcha-box">4 × 8 = ?</div>
          <input
            type="text"
            placeholder="Enter answer"
            value={captchaAnswer}
            onChange={(e) => setCaptchaAnswer(e.target.value)}
            required
          />
        </div>

        <button type="submit">Submit</button>
      </form>

      {toast.message && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}
    </div>
      </div>

      {/* Map Section */}
      <div className="contact-map">
        <h3>Find Us on Map</h3>
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.421581463041!2d72.50858287507606!3d23.010501016173158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84f3cc4a7fdf%3A0x2f0ab2585fa1313!2sFACTBYTE%20IT%20SOLUTIONS%20PVT%20LTD!5e0!3m2!1sen!2sin!4v1692954527641!5m2!1sen!2sin"
          width="100%"
          height="400"
          style={{ border: 0, borderRadius: "12px" }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
}
