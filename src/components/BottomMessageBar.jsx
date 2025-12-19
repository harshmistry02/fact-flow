import React from "react";
import "./cssfile/BottomMessageBar.css";

export default function BottomMessageBar({
  email = "support@fact-flow.in",
  phone = "+91 8347958150",
  scheduleHref = "https://cal.com/fact-flow-sy5hsd",
}) {
  const currentYear = new Date().getFullYear();

  return (
    <div className="bottom-bar">
      {/* LEFT */}
      <div className="bottom-left">
        <span className="bottom-email">{email}</span>
        <span className="bottom-phone">{phone}</span>
      </div>

      {/* CENTER */}
      <div className="bottom-center">
        <span>
          {currentYear} © Design & Develop by Fact Flow Technologies
        </span>
      </div>

      {/* RIGHT */}
      <div className="bottom-right">
        <a href={scheduleHref} className="schedule-btn">
          Schedule Meeting
        </a>
      </div>
    </div>
  );
}
