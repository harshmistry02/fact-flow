import { useState } from "react";
import "./cssfile/TopMessageBar.css";

export default function TopMessageBar({ onClose }) {
  const handleClose = () => {
    localStorage.setItem("topMessageClosed", "true");
    onClose();
  };

  // Get current year dynamically
  const currentYear = new Date().getFullYear();

  return (
    <div className="top-message-bar">
      <span>Download Fact Flow's Workforce Fraud Files {currentYear}</span>
      <a href="/pricing" className="cta-button">Click Here</a>
      <button
        className="close-btn"
        onClick={handleClose}
        aria-label="Close Top Message"
      >
        &times;
      </button>
    </div>
  );
}
