import React from "react";
import "./pagescss/Product.css";
import { FaCheckCircle } from "react-icons/fa";
import { motion } from "framer-motion";
import { FaPlay } from "react-icons/fa";



const Portal = () => {
  return (
    <>
      {/* ---------------- Portal Section ---------------- */}
      <section className="portal-section">
        <div className="portal-content">
          <h2 className="portal-heading">
            Business Identity Verification <br />
            Platform Powered By Real-Time <br />
            Government Data
          </h2>

          <p className="portal-description">
            Instantly verify Indian businesses, reduce onboarding delays, and
            stay compliant — all from one unified platform. FACT FLOW TECHNOLOGIES Portal delivers
            live data, AI-powered risk scoring, and end-to-end KYC/AML
            compliance tools for fast, secure business verification.
          </p>

          <ul className="portal-list">
            <li>
              <FaCheckCircle className="icon" /> Instant Business Verification
            </li>
            <li>
              <FaCheckCircle className="icon" /> Early Fraud & Mule Account
              Detection
            </li>
            <li>
              <FaCheckCircle className="icon" /> Live Financial & Compliance
              Data
            </li>
            <li>
              <FaCheckCircle className="icon" /> Seamless API Integration
            </li>
            <li>
              <FaCheckCircle className="icon" /> Comprehensive KYC/AML
              Compliance
            </li>
          </ul>

        <a href="/contact" className="demo-btn">
           Request a Demo
        </a>
        </div>

        <div className="portal-image">
          <div className="image-wrapper">
           <img src="/portal.png" alt="Manual KYC" />
            
          </div>
        </div>
      </section>
      {/* ---------------- heading-video-section ---------------- */}
      <section className="heading-video-section">
      <div className="content">
        <h1 className="heading">
          Real-time PAN Card Verification with Plug & Play API's
        </h1>
      </div>

      <div className="video-container">
        <video autoPlay loop muted playsInline>
          <source src="/Pan.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </section>

      {/* ---------------- Challenge Section ---------------- */}
      <section className="challenge-section">
  <h2 className="challenge-title">
    The Challenge with Traditional Verification Methods
  </h2>

 
    {/* First Card → Fade In from Left */}
       
       <div className="challenge-container">
    {/* First Card → Fade In from Left */}
    <motion.div
      className="challenge-card"
      whileHover={{ scale: 1.05, rotate: 1 }} // hover: slight tilt
      initial={{ opacity: 0, x: -100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="card-text">
        <h3>Time-consuming manual KYC and onboarding processes</h3>
        <p>
          Verifying business identities manually takes a lot of time.
          Teams often need to collect documents, send emails, and follow
          up, which causes long delays in onboarding and increases the
          workload for everyone involved.
        </p>
      </div>
      <div className="card-image">
        <img src="/Portal1.jpeg" alt="Manual KYC" />
      </div>
    </motion.div>

    {/* Second Card → Fade In from Right with Bounce */}
    <motion.div
      className="challenge-card"
      whileHover={{ scale: 1.05, rotate: -1 }}
      initial={{ opacity: 0, x: -100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "backOut", delay: 0.3 }}
    >
      {/* Image Left */}
      <div className="card-image">
      <img src="/Portal2.jpeg" alt="Outdated Business Info" />
      </div>

      {/* Text Right */}
      <div className="card-text">
      <h3>Outdated or incomplete business information</h3>
       <p>
          Many businesses rely on data that is no longer valid. This makes
          it hard to confirm if a company is still active, registered, or
          trustworthy, leading to wrong decisions and wasted time.
       </p>
       </div>
    </motion.div>

    {/* 3 Card → Fade In from Left */}
    <motion.div
      className="challenge-card"
      whileHover={{ scale: 1.05, rotate: 1 }} // hover: slight tilt
      initial={{ opacity: 0, x: -100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="card-text">
        <h3>Inability to detect frauds and fake entities early</h3>
        <p>
          Without proper tools, it is difficult to spot fake companies or
          mismatched details. This can result in working with fraudsters,
          leading to financial loss and legal problems later.
        </p>
      </div>
      <div className="card-image">
        <img src="/Portal3.jpeg" alt="Manual KYC" />
      </div>
    </motion.div>

    {/* 4 Card → Fade In from Right with Bounce */}
    <motion.div
      className="challenge-card"
      whileHover={{ scale: 1.05, rotate: -1 }}
      initial={{ opacity: 0, x: -100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "backOut", delay: 0.3 }}
    >
      {/* Image Left */}
      <div className="card-image">
      <img src="/Portal4.jpeg" alt="Outdated Business Info" />
      </div>

      {/* Text Right */}
      <div className="card-text">
      <h3>Difficulty in maintaining regulatory KYC/AML compliance</h3>
       <p>
          KYC and AML rules often change. Manually keeping up with these
          updates is difficult and mistakes can result in compliance failures,
          fines, or delays during audits.
       </p>
       </div>
    </motion.div>

    {/* 5 → Fade In from Left */}
    <motion.div
      className="challenge-card"
      whileHover={{ scale: 1.05, rotate: 1 }} // hover: slight tilt
      initial={{ opacity: 0, x: -100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="card-text">
        <h3>Fragmented systems causing operational inefficiencies</h3>
        <p>
          Information is often stored across multiple systems. Teams have to
          switch between different platforms to complete a single task, wasting
          time and causing confusion.
        </p>
      </div>
      <div className="card-image">
        <img src="/Portal5.jpeg" alt="Manual KYC" />
      </div>
    </motion.div>

    {/* 6 Card → Fade In from Right with Bounce */}
    <motion.div
      className="challenge-card"
      whileHover={{ scale: 1.05, rotate: -1 }}
      initial={{ opacity: 0, x: -100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "backOut", delay: 0.3 }}
    >
      {/* Image Left */}
      <div className="card-image">
      <img src="/Portal6.jpeg" alt="Outdated Business Info" />
      </div>

      {/* Text Right */}
      <div className="card-text">
      
        <h3>Lack of real-time data access and insights for decision-making</h3>
        <p>
            Without up-to-date data, businesses make decisions based on guesswork.
            This leads to poor risk assessment and missed chances to stop problems
            before they grow.
       </p>
       </div>
    </motion.div>

   

    {/* benefit-section */}
  <section className="benefits">
      {/* Center Circle */}
      <div className="benefits-center">
        <h2>Who Benefits?</h2>
      </div>

      {/* Four Cards */}
      <div className="benefits-wrapper">
        <div className="benefit-card card-top">
          <h3>NBFCs & Banks</h3>
          <p>Fast onboarding, reduced risk, better compliance.</p>
        </div>
        <div className="benefit-card card-right">
          <h3>Fintech Platforms</h3>
          <p>Seamless KYC, AML checks & instant onboarding.</p>
        </div>
        <div className="benefit-card card-bottom">
          <h3>Enterprises</h3>
          <p>Vendor verification & automated legal compliance.</p>
        </div>
        <div className="benefit-card card-left">
          <h3>Compliance Teams</h3>
          <p>Quick checks, simplified workflows, audit-ready.</p>
        </div>
      </div>
    </section>

  </div>
</section>

    </>
  );
};

export default Portal;
