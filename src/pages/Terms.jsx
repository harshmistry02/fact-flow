import React from "react";
import "./pagescss/Terms.css";
import { Link } from "react-router-dom";

const Terms = () => {
  return (
    <div className="terms-page">
      {/* Header */}
      <section className="terms-header">
        <div className="header-content">
          <h1>Terms & Conditions</h1>
          <p>The legal agreement between you and Fact Flow Technologies</p>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="breadcrumb">
        <Link to="/">Home</Link> <span>›</span> Terms & Conditions
      </div>

      {/* Content */}
      <div className="terms-container">
        {/* Intro */}
        <div className="intro">
          <p className="last-updated">Last updated: August 3, 2025</p>
          <p>
            Welcome to FACT-FLOW platform. By accessing or using our platform,
            you agree to comply with and be bound by these Terms and Conditions
            (T&C). If you do not agree to these terms, you must discontinue using
            the platform.
          </p>
        </div>

        {/* General Terms */}
        <div className="section-card">
          <div className="section-header">
            <i className="fas fa-info-circle"></i>
            <h3>General Terms</h3>
          </div>
          <ul className="general-points">
            <li>
              You are solely responsible for maintaining the confidentiality of
              your user account details.
            </li>
            <li>
              All data we provide is collected from public sources and provided
              to you upon your request.
            </li>
            <li>
              We don't own the data. We only collect and collate the data on a
              best efforts basis. So, we are not responsible for either any
              errors in the data or the data's correctness and completeness.
            </li>
            <li>
              You will use the data only for your end-use requirements. You
              shall not scrape, resell, reverse engineer, copy, quote or sell,
              license or redistribute this data in any manner.
            </li>
            <li>You are required to adhere to the obligations of the data sources.</li>
            <li>You will pay all fees promptly and without delay.</li>
            <li>We can terminate the account on breach of these TOS.</li>
          </ul>
        </div>

        {/* Definitions */}
        <div className="section-card">
          <div className="section-header">
            <i className="fas fa-book"></i>
            <h3>Definitions</h3>
          </div>
          <p>
            The user is referred to as "You". If the user is an individual, You
            means such individual. If the user is a corporation, partnership or
            other entity ("Corporate Entity"), You refers to such Corporate
            Entity and the individual represents and warrants that the individual
            has the authority to bind the Corporate Entity.
          </p>
          <p>
            By accessing or using the Service, You acknowledge that You have
            read, understand and agree to be legally bound by these Terms of
            Service ("Terms of Service" or "Agreement") and you represent that
            you have the legal capacity to be bound by these Terms of Use whether
            or not You have a registered account for the Service.
          </p>
        </div>

        {/* Agreement Box */}
        <div className="disclaimer-box">
          <div className="agreement-header">
            <i className="fas fa-exclamation-circle"></i>
            <h3>Your Agreement</h3>
          </div>
          <p>
            By accessing or using the Fact Flow Technologies platform, you
            acknowledge that you have read, understood, and agree to be bound by
            these Terms & Conditions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Terms;
