import React, { useState } from "react";
import "./pagescss/pricing.css";

const Pricing = () => {
  const [billing, setBilling] = useState("monthly");

  const plans = [
    {
      name: "STANDARD",
      monthly: 12.04,   
      yearly: 115.54,
      description: "Best for individuals starting their journey.",
      features: [
        "Data Access : CIN, GSTIN,DIN",
        "25 verified credits/month",
        "Basic (Gst Filters + CIN filters)",
        "Support : email 24 hrs revert back",
      ],
    },
    {
      name: "PREMIUM",
      monthly: 24.08,
      yearly: 231.27,
      description: "Perfect for small teams who need advanced features.",
      features: [
         "Data Access : CIN, DIN, GSTIN",
        "55 verified credits/month",
        "Enhanced (Gst Filters + CIN filters + Turnover slabs from back-end)",
        "CRM/API Integration",
        "Support : email 24 hrs revert back, WhatsApp & Call",
      ],
      popular: true,
    },
    {
      name: "BUSINESS",
      monthly: 48.18,    
      yearly: 462.27,
      description: "For large businesses scaling operations.",
      features: [
        "Data Access : CIN, DIN, GSTIN",
        "112 verified credits/month",
        "Smart + Custom Flags (Gst Filters +  CIN filters + Turnover slabs and Active/ Inactive GST status from back-end)",
        "Custom Reports (PDF & Excel)",
        "CRM/API Integration",
        "Support : email 24 hrs revert back, WhatsApp & Call",
      ],
    },
  ];

  return (
    <section className="pricing-section">
      <div className="pricing-wrapper">
        {/* Left Side */}
        <div className="pricing-left">
          <h2>Flexible Pricing Plans To Power Your Growth 🚀</h2>
          <p>
            Choose from flexible pricing options designed to suit every business.
            Whether you’re just starting or scaling fast, our plans deliver
            <b> value, transparency, and the tools you need to succeed.</b>
          </p>

          {/* Billing Toggle */}
          <div className="billing-toggle">
            <button
              className={billing === "monthly" ? "active" : ""}
              onClick={() => setBilling("monthly")}
            >
              Monthly
            </button>
            <button
              className={billing === "yearly" ? "active" : ""}
              onClick={() => setBilling("yearly")}
            >
              Yearly <span className="save">Save 20%</span>
            </button>
          </div>

          <div className="btn-center">
           <button 
               className="pricing-btn" 
                    onClick={() => window.location.href = "/contact"}
               >
                     Start Your Pricing Plan Journey
                </button>
          </div>
        </div>

        {/* Right Side: Illustration */}
        <div className="pricing-right">
          <img src="/pricing.png" alt="Manual KYC" />
        </div>
      </div>

      {/* Pricing Plans */}
      <div className="pricing-card-container">
        <h3 className="pricing-title">Pricing Plans</h3>
        <div className="cards">
          {plans.map((plan, i) => (
            <div key={i} className={`card ${plan.popular ? "popular" : ""}`}>
              
              <h4>{plan.name}</h4>
              <p className="description">{plan.description}</p>
              <p className="price">
                ${billing === "monthly" ? plan.monthly : plan.yearly}
                <span> / {billing}</span>
              </p>
              <ul className="features">
                {plan.features.map((f, j) => (
                  <li key={j}>✔️ {f}</li>
                ))}
              </ul>
              <button 
                      className="signup-btn" 
                      onClick={() => window.location.href = "/signup"}
              >
                      Choose Plan
               </button>
            </div>
          ))}
        </div>
      </div>

      {/* Background Circles */}
      <div className="bg-circle circle1"></div>
      <div className="bg-circle circle2"></div>
    </section>
  );
};

export default Pricing;
