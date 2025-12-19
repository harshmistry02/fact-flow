import React, { useEffect, useState, useRef } from "react";
import "./pagescss/Solutions.css";

const Solutions = () => {
  const [stats, setStats] = useState({
    companies: 0,
    directors: 0,
    dataPoints: 0,
    sources: 0,
  });

  useEffect(() => {
    const target = { companies: 31, directors: 50, dataPoints: 25, sources: 500 };
    const duration = 2000, steps = 60;
    let step = 0;

    const interval = setInterval(() => {
      step++;
      setStats({
        companies: Math.min(Math.floor((target.companies / steps) * step), target.companies),
        directors: Math.min(Math.floor((target.directors / steps) * step), target.directors),
        dataPoints: Math.min(Math.floor((target.dataPoints / steps) * step), target.dataPoints),
        sources: Math.min(Math.floor((target.sources / steps) * step), target.sources),
      });
      if (step >= steps) clearInterval(interval);
    }, duration / steps);

    return () => clearInterval(interval);
  }, []);
  
  

  const features = [
    {
      title: "Lead Database",
      desc: "Potential B2B lead database. Screen companies by revenue, profit, industry, location, age+, Download data in excel.",
     
    },
    {
      title: "Financial Performance",
      desc: "Analyze revenue, profit/loss, and key financial ratios in charts.",
      icon: "/icons/onboard.svg",
    },
    {
      title: "GST Analysis and Report",
      desc: "Detailed GST insights with automated analysis and compliance reports.",
      icon: "/icons/gst.svg",
    },
    {
      title: "Company Analysis and Report",
      desc: "Comprehensive analysis of companies with financials, compliance, and director data.",
      icon: "/icons/analysis.svg",
    },
    {
      title: "Directors & KMP",
      desc: "View all key managerial personnel with contact, PAN, and history.",
      icon: "/icons/risk.svg",
    },
     {
      title: "Risk Assessment",
      desc: "Prevent corporate credit risk. Standalone & group performance, compliance, financial & profit manipulation test, news+.",
      icon: "/icons/risk.svg",
    },
  ];
    
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
    useEffect(() => {
    const video = videoRef.current;
    video.play();
    video.playbackRate = 1.5;  // Set speed to 1.5x (fast)
  }, []);

  const togglePlayPause = () => {
    const video = videoRef.current;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };
  
  
  return (
    <>
    <section className="solutions">
      {/* Solutions Grid */}
      <h2 className="solutions-title">Solutions</h2>
      <div className="solutions-grid">
        {features.map((item, index) => (
          <div key={index} className="solution-card">
            
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Hero Section with Stats */}
      <div className="hero-content">
        <div className="hero-text">
          <h1>
            Indian Private & Public <br /> Company Financial Data APIs
          </h1>
          <p>
            Use <span className="highlight">FactAPIs</span> to build your
            product or stream latest & accurate Indian company information to
            automate your credit & business decisions.
          </p>
          <p className="subtext">Build, Automate & Grow.</p>

          <div className="hero-buttons">
           <a href="/signin" className="btn btn-primary">
              View List of APIs
           </a>
            <a href="/contact" className="btn btn-secondary">
               Start for Free
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <h3>{stats.companies}+ Lakh</h3>
              <p>Indian Companies</p>
            </div>
            <div>
              <h3>{stats.directors}+ Lakh</h3>
              <p>Indian Directors</p>
            </div>
            <div>
              <h3>{stats.dataPoints}+ Crore</h3>
              <p>Data Points</p>
            </div>
            <div>
              <h3>{stats.sources}+</h3>
              <p>Reliable Sources</p>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img src="/API.svg" alt="Hero Illustration" />
        </div>
      </div>
    </section>

     <section className="demo-section">
      <div className="demo-content">
        <h2>Ready to Transform Your Verification Process?</h2>
        <p>
          See the FACT FLOW Portal in action and discover how it can streamline
          onboarding, reduce risk, and ensure compliance.
        </p>
        <a href="/contact" className="demo-button">Request a Demo</a>
      </div>

      <div className="demo-video">
        <video
          ref={videoRef}
          src="/Fact Flow.mp4"
          poster="/video-poster.png"
        
          loop
          muted={true}
          controls
          className="responsive-video"
          playsInline
        >
          Your browser does not support the video tag.
        </video>

      
      </div>
    </section>

 
  <section className="overview">
      <div className="overview-header">
        <p className="overview-tag">OVERVIEW</p>
        <h1>FactAPIs</h1>
        <p className="overview-subtitle">
          FactAPIs Helps You Access & Verify Any Indian Company & Director Information.
        </p>
      </div>

      <div className="overview-cards">
        <div className="overview-card">
          <h2>FactReports APIs</h2>
          <p>
            Access accurate & latest Indian Private & Public company registration,
            financial, legal cases, charges, shareholders, directors, parent &
            subsidiary companies, auditors, related parties, documents and more.
          </p>
        </div>

        <div className="overview-card">
          <h2>FactVerify APIs</h2>
          <p>
            Verify Company Status, Last Balance Sheet Date, MSME, Udyam Number,
            PAN, GSTIN, LEI of any Indian Company. Verify DIN Validity,
            Disqualification Status, Deactivation Status of any Indian Director.
          </p>
        </div>

        <div className="overview-card">
          <h2>Custom APIs</h2>
          <p>
            Not finding what you are looking for? Connect with us to create tailor-made
            APIs to suit your requirements. Reach us at{" "}
            <span className="overview-highlight">support@fact-flow.in</span> or{" "}
            <span className="overview-highlight">+91 83479 58150</span> to discuss.
          </p>
        </div>
      </div>
    </section>
    </>
  );
};

export default Solutions;
