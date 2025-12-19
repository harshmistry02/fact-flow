import React from "react";
import "./pagescss/Services.css";
import { FaCogs, FaCode, FaShoppingCart } from "react-icons/fa";
import { FaUsers, FaProjectDiagram, FaRocket, FaDollarSign } from "react-icons/fa";

const Services = () => {

  return (
    <>
    <section className="services-section">
      <div className="services-container">
        
        {/* Left Content */}
        <div className="services-content">
          <h1 className="services-title">
            India’s Leading Website Development Company For{" "}
            <span className="highlight">Custom Web Solutions</span>
          </h1>
          
          <p className="services-desc">
            At Fact Flow Technologies, we specialize in building high-performance,
            scalable, and secure websites tailored to your business needs.
            Whether you’re looking for a custom website, eCommerce platform,
            or CMS solution, our team of expert developers provides end-to-end
            web solutions designed to accelerate business growth.
          </p>
          
          <a href="/contact" className="services-btn">
              Get a Free Quote
          </a>
        </div>

        {/* Right Image */}
        <div className="services-image">
          <img src="/Testing & QA Services.jpeg" alt="Hero Illustration" />
        </div>
      </div>
    </section>
    

   <section className="expertise-section">
  <div className="container">
    <h2 className="expertise-title">
      Our Expertise: <span>Comprehensive Web Development Solutions</span>
    </h2>
    <p className="expertise-subtitle">
      We build innovative, user-centric digital solutions powered by modern technologies.
      Our services ensure performance, scalability, and business growth.
    </p>

    <div className="expertise-diagram">
      <div className="center-orb">Web Development</div>

      <div className="service-orb indigo">
        <span className="icon">📝</span> CMS Development
      </div>

      <div className="service-orb pink">
        <span className="icon">🔗</span> API Development
      </div>

      <div className="service-orb cyan">
        <span className="icon">🛒</span> E-Commerce Development
      </div>
    </div>
  </div>
</section>

<section className="expertise-section">
      <div className="expertise-container">
        {/* Title */}
        <h2 className="expertise-heading">Why Choose Us?</h2>
        <p className="expertise-subtitle">
          We deliver high-quality, scalable, and user-friendly solutions tailored 
          to your business needs. Our expertise ensures your digital presence stands 
          out and performs seamlessly across all devices.
        </p>

        {/* Features */}
        <div className="expertise-features">
          <div className="feature-box">
            <span className="feature-icon">⚡</span>
            <h3>Fast Performance</h3>
            <p>
              Optimized solutions that ensure quick loading times and smooth user experiences.
            </p>
          </div>

          <div className="feature-box">
            <span className="feature-icon">🎨</span>
            <h3>Modern UI/UX</h3>
            <p>
              Visually appealing, intuitive, and responsive designs for maximum engagement.
            </p>
          </div>

          <div className="feature-box">
            <span className="feature-icon">🔒</span>
            <h3>Secure Solutions</h3>
            <p>
              Built with the latest security practices to protect your data and users.
            </p>
          </div>
        </div>

      </div>
    </section>
    {/**/}
   <section className="cms-section">
      <div className="cms-card">
        <div className="cms-header">
          <h2>CMS Development</h2>
        </div>
        <div className="cms-body">
          <p>
            At Fact Flow Technologies, we build custom content management systems that
            empower businesses to manage their websites without writing code.
            From WordPress to enterprise-grade platforms like Drupal and TYPO3,
            we develop scalable CMS solutions that put you in control.
          </p>
          <a href="/contact" className="cms-btn">
              Read More
          </a>
        </div>
      </div>
    </section>
     {/**/}
      <section className="why-choose-section">
      <div className="container">
        <h2 className="why-title">
          Why Choose <span>Fact Flow Technologies</span> for Your Web Development Needs?
        </h2>
        <p className="why-subtitle">
          As a premier native app development company in USA & UK, we prioritize customer satisfaction by offering continuous support and regular updates as integral components of our services. Here are key reasons highlighting the advantages of opting for native application development.
        </p>

        <div className="why-grid">
          <div className="why-card">
            <FaUsers className="why-icon" />
            <h3>Experienced Developers</h3>
            <p>
              Our team has a proven track record of delivering high-quality websites for businesses across multiple industries.
            </p>
          </div>

          <div className="why-card">
            <FaProjectDiagram className="why-icon" />
            <h3>Tailored Solutions</h3>
            <p>
              We focus on understanding your unique business goals to create custom solutions that align with your brand.
            </p>
          </div>

          <div className="why-card">
            <FaRocket className="why-icon" />
            <h3>Agile Approach</h3>
            <p>
              We use agile methodologies, ensuring fast delivery, continuous feedback, and maximum transparency throughout the project.
            </p>
          </div>

          <div className="why-card">
            <FaDollarSign className="why-icon" />
            <h3>Cost-Effective Services</h3>
            <p>
              Our web development services are designed to provide you with the best value, regardless of your project’s scope or complexity.
            </p>
          </div>
        </div>
      </div>
    </section>
  
  
    </>
  );
};

export default Services;
