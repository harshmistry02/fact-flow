import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import "./pagescss/Hero.css"; 

export default function Hero() {
  // ------------------ HERO SLIDES ------------------
  const slides = [
    {
      id: 2,
      title: "Where Verified Data Meets Responsible Innovation!",
      desc: "Purpose-built for Banks, NBFCs, Fintechs, and Enterprises—large or small—to seamlessly generate leads, verify businesses, detect fraud, and ensure compliance with real-time precision.",
      features: [
        "Director360: End-to-End Business Profile Intelligence",
        "Real-Time Data & Advanced Lead Generation Filters",
        "Financial Tracking",
        "Smart Credit Risk Scoring with MADS Report",
        "Seamless KYC & AML with GSTIN, DIN, CIN, PAN, UDYAM & IEC",
        "22+ APIs – Plug, Play and Perform",
      ],
      img: "/hero.png",
      cta: "📊 Try FactFlow-Portal",
      link: "/services",
      
    },
    {id: 1,
      title: "Custom Web & Mobile Apps That Drive Business Growth",
      desc: "Build powerful web and mobile applications that deliver measurable results. We partner with you, ensuring transparent development and reliable, on-time delivery—all focused on maximizing your ROI, not just billable hours.",
      features: [
        "We Build for Your Bottom Line.",
        "On-Time, On Budget, Every Time.",
        "Transparent Partnership & Collaboration.",
      ],
      img: "/Home1.png",
      cta: "🚀 Get a Free Consultation",
      link: "/contact",
      
    },
  ];

    const [current, setCurrent] = useState(0);

  useEffect(() => {
    const duration = current === 0 ? 10000 : 5000;

    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, duration);

    return () => clearTimeout(timer);
  }, [current]);

  // ------------------ CLIENTS SLIDES ------------------
  const logos = [
    "/Canara.jpeg",
    "/Kotak.jpeg",
    "/Union.jpeg",
    "/HDFC.jpeg",
    "/Aditya.jpeg", 
    "/JustDial.jpeg",
    "/Bajaj.jpeg", 
  ];
  const [currentLogo, setCurrentLogo] = useState(0);

  // Auto slide for Clients
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLogo((prev) => (prev + 1) % logos.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [logos.length]);

  {/* StatsSection (Below Hero) */}
     const statsData = [
  { value: 50, suffix: "+ Lakhs", label: "Director Incorporation Data " },
  { value: 31, suffix: "+ Lakhs", label: "Companies Incorporation Data" },
  { value: 1.5, suffix: " Crore", label: "GST Information Data" },
  { value: 50, suffix: "+", label: "Public Repositories" },
  { value: 1.5, suffix: "+ Lakhs", label: "Pan Verification Report" },
  { value: 2, suffix: "+ Crore", label: "Records" },
];

  const [counts, setCounts] = useState(statsData.map(() => 0));

  useEffect(() => {
    const intervals = statsData.map((stat, index) => {
      let start = 0;
      const end = stat.value;
      const duration = 2000; // 2 sec animation
      const step = end / (duration / 30);

      return setInterval(() => {
        start += step;
        if (start >= end) {
          clearInterval(intervals[index]);
          start = end;
        }
        setCounts((prev) => {
          const newCounts = [...prev];
          newCounts[index] = parseFloat(start.toFixed(1));
          return newCounts;
        });
      }, 30);
    });

    return () => intervals.forEach(clearInterval);
  }, []);

 const useCases = [
  { title: "Companies", icon: "🏢" },
  { title: "Directors", icon: "🧑‍💼" },
  { title: "Check GST", icon: "✅" },
  { title: "Check Financials", icon: "📈" },
  { title: "Check Legal Cases", icon: "⚖️" },
  { title: "Identity Verification", icon: "🆔" },
  { title: "Business Information", icon: "📋" },
  { title: "KYC/AML Compliance", icon: "🛡️" },
  { title: "Decision-Making", icon: "💡" },
  { title: "PAN Verification", icon: "🔍" },
  { title: "Fraud Verification", icon: "🚨" },
 { title: "Detailed Company Report", icon: "📝" }


];

  return (
    <>
     {/* HERO SECTION */}
           <section className="hero">
             <div className="hero-container">
               {slides.map((slide, index) => (
                 <div
                   key={slide.id}
                   className={`hero-slide ${index === current ? "active" : ""}`}
                 >
                   <div className="hero-text">
                     <h1>{slide.title}</h1>
                     <p>{slide.desc}</p>
                     <ul>
                       {slide.features.map((f, i) => (
                         <li key={i}>✔ {f}</li>
                       ))}
                     </ul>
                     <Link to={slide.link} className="btn-cta">
                       {slide.cta}
                     </Link>
                   </div>
                   <div className="hero-image">
                     <img src={slide.img} alt={slide.title} />
                   </div>
                 </div>
               ))}
             </div>
      
        
        
        {/* Slide dots */}
        <div className="dots">
          {slides.map((_, index) => (
            <span
              key={index}
              className={`dot ${index === current ? "active" : ""}`}
              onClick={() => setCurrent(index)}
            ></span>
          ))}
        </div>
      </section>

    {/* usecasesSection */}
    <section className="usecases">
      <h2 className="usecases__title">Discover the solution that best suits your needs</h2>
      <p className="usecases__subtitle">
        Fine-tuned data collection for any use case
      </p>
      <div className="usecases__scroll">
        <div className="usecases__track">
          {useCases.concat(useCases).map((item, index) => (
            <div key={index} className="usecases__card">
              <span className="usecases__icon">{item.icon}</span>
              <p className="usecases__text">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

     {/* WhatsNewSection */}
       <section className="whatsnew-section">
      <div className="whatsnew-container">
        {/* Left Title */}
        <div className="whatsnew-title">
          <h2>What's <br /> New?</h2>
        </div>
        {/* Right Cards */}
        <div className="whatsnew-cards">
          {/* Card 1 */}
          <div className="whatsnew-card">
            <h3>
              Director Connect Detail{" "}
              <span className="new-badge">✨ New</span>
            </h3>
            <p>
              Get the contact information of any director holding approved DIN in India.
            </p>
            <div className="whatsnew-stats">
              <span className="big-text">50</span>
              <span className="sub-text">Lakhs+ Directors</span>
            </div>
            <a href="Contact" className="get-link">Get Contacts →</a>
          </div>
          {/* Card 2 */}
          <div className="whatsnew-card">
            <h3>
              GST Connect Detail{" "}
              <span className="new-badge">✨ New</span>
            </h3>
            <p>
              Get the contact information of any of the 1.5 Cr active GSTINs instantly.
            </p>
            <div className="whatsnew-stats">
              <span className="big-text">1.5</span>
              <span className="sub-text">Crore+ GSTs</span>
            </div>
            <a href="Contact" className="get-link">Get Contacts →</a>
          </div>
           {/* Card 3 */}
          <div className="whatsnew-card">
            <h3>
              IEC Connect Detail{" "}
              <span className="new-badge">✨ New</span>
            </h3>
            <p>
              Get the contact information of any IEC Registration in India.
            </p>
            <div className="whatsnew-stats">
              <span className="big-text">3.5</span>
              <span className="sub-text">Lakhs+ Directors</span>
            </div>
            <a href="Contact" className="get-link">Get Contacts →</a>
          </div>
        </div>
      </div>
    </section>

      {/* CLIENTS SECTION (Below Hero) */}
      <section className="clients-section">
      <h2 className="clients-title">Trusted by Valuable Clients</h2>

      <div className="clients-carousel">
        <div className="logos-track">
          {/* Duplicate logos for infinite scrolling */}
          {logos.concat(logos).map((logo, index) => (
            <div key={index} className="client-logo">
              <img src={logo} alt={`Client ${index + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
      
     {/* StatsSection  */} 
    <section className="stats-section">
      <h5 className="stats-subtitle">WHY FACTFLOW-FINANCIALS</h5>
        <h2 className="stats-title">
          We care about things that matter for your growth
        </h2>
      <p className="stats-desc">
          It is not just about the numbers. It is the representation of an
          insightful analytical experience.
      </p>
      <div className="stats-grid">
       {statsData.map((stat, index) => (
      <div key={index} className="stat-card">
         <h3 className="stat-value">
           {counts[index]}
           {stat.suffix}
         </h3>
        <p className="stat-label">{stat.label}</p>
      </div>
      ))}
     </div>
    </section>
    
      {/* ReportSection  */}
      <section className="report-section">
      <div className="report-container">
        {/* Left Content */}
        <div className="report-text">
          <h2>
            Need the <span>Bigger Picture?</span> <br />
            Get Full Reports on Newly Registered Companies!
          </h2>
          <p>
            New Company Alerts provides everything you need to understand your
            leads – detailed company data plus directors' contact information in
            one place.
          </p>
          <button
             className="report-btn"
             onClick={() => (window.location.href = "/contact")}
             >
            📄 Get Your Daily Reports Now
             </button>

        </div>
        {/* Right Image */}
        <div className="report-image">
          <img src="/Report.webp" alt="Business Report" />
        </div>
      </div>
     </section>

    </>
  );
}
