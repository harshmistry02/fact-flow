import React from "react";
import "./pagescss/Privacy.css";

const Privacy = () => {
  return (
    <div className="privacy-page">
      {/* Header */}
      <section className="privacy-header">
        <div className="container">
          <h1 className="privacy-title">Privacy Policy</h1>
          <p className="privacy-subtitle">
            How we protect and manage your personal information at Fact Flow
            Technologies
          </p>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="container breadcrumb">
        <nav>
          <ol>
            <li>
              <a href="/">Home</a>
              <span className="separator">&gt;</span>
            </li>
            <li>
              <span>Privacy Policy</span>
            </li>
          </ol>
        </nav>
      </div>

      {/* Content */}
      <div className="container policy-container">
        <div className="policy-card">
          <div className="intro-text">
            <p className="last-updated"></p>
            <p>
              This Privacy Policy describes how Fact Flow Technologies ("we",
              "us", or "our") collects, uses, and discloses your personal
              information when you use our website and services.
            </p>
          </div>

          {/* Section 1 */}
          <div className="section-card">
            <div className="section-header">
              <div className="section-number">1</div>
              <h3>Commitment to Your Privacy</h3>
            </div>
            <div className="section-content">
              <p>
                DataInsight Analytics ("Us" or "We") is committed to your
                privacy. The information that we collect from you about you and
                your organization is used to identify you for delivering our
                data analytics services, to communicate regarding your
                transactions and activities, for billing and invoicing, and
                other legitimate business purposes.
              </p>
              <p>
                This information will be used only in accordance with this
                privacy policy. This privacy policy details the basis on which
                DataInsight Analytics collects and uses personal information
                through the usage of this Website. It does not address the use
                of information not provided directly to DataInsight Analytics by
                its users; for such information, please see our Terms of Use.
              </p>
            </div>
          </div>

          {/* Section 2 */}
          <div className="section-card">
            <div className="section-header">
              <div className="section-number">2</div>
              <h3>Data Sharing</h3>
            </div>
            <div className="section-content">
              <p>
                We do not share visitor information with third parties for
                marketing purposes. For example, even when using integrated
                services like Facebook or Google, no information about the pages
                you access on our website is relayed back to them.
              </p>
              <div className="highlight-box">
                <p>
                  Data may be shared with affiliated companies for the purpose
                  of developing analytical models, improving our services,
                  website enhancements, and other legitimate business
                  objectives. Such information as we collect might be shared
                  with government authorities when we are legally required to do
                  so.
                </p>
              </div>
            </div>
          </div>

          {/* Section 3 */}
          <div className="section-card">
            <div className="section-header">
              <div className="section-number">3</div>
              <h3>IP Address</h3>
            </div>
            <div className="section-content">
              <p>
                We may collect information about your computer, including where
                available your IP address, operating system, browser type, and
                device information for system administration and analytical
                purposes.
              </p>
              <p>
                This is statistical data about our users' browsing actions and
                patterns, which helps us improve our services and website
                experience. This data does not identify any individual and is
                used solely for analytical purposes.
              </p>
            </div>
          </div>

          {/* Section 4 */}
          <div className="section-card">
            <div className="section-header">
              <div className="section-number">4</div>
              <h3>Data Security</h3>
            </div>
            <div className="section-content">
              <p>We implement robust security measures to protect data:</p>
              <ul>
                <li>
                  Passwords are encrypted and never stored in plaintext
                </li>
                <li>
                  Employee access to sensitive information is strictly limited
                </li>
                <li>
                  Payment details are processed through secure gateways
                </li>
                <li>
                  Credit/debit card details are never stored on our servers
                </li>
                <li>
                  Only authorization data is kept with our merchant bank
                </li>
              </ul>
            </div>
          </div>

          {/* Section 5 */}
          <div className="section-card">
            <div className="section-header">
              <div className="section-number">5</div>
              <h3>System Security</h3>
            </div>
            <div className="section-content">
              <p>We implement comprehensive infrastructure security:</p>
              <ul>
                <li>Advanced firewall protection</li>
                <li>Regular audits & vulnerability assessments</li>
                <li>Intrusion detection & prevention</li>
                <li>Physical security controls</li>
                <li>Continuous monitoring</li>
              </ul>
              <p>
                All reasonable efforts are made to secure our servers and
                prevent unauthorized access to sensitive information.
              </p>
            </div>
          </div>

          {/* Section 6 */}
          <div className="section-card">
            <div className="section-header">
              <div className="section-number">6</div>
              <h3>Links to Third Party Websites</h3>
            </div>
            <div className="section-content">
              <p>
                Our Website may contain links to other websites of interest.
                Once you leave our site, we do not control external websites.
              </p>
              <p>
                We cannot be responsible for the protection and privacy of any
                information provided to third-party sites. Please review their
                policies before sharing data.
              </p>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="disclaimer-box">
            <h3>Important Notice</h3>
            <p>
              IF YOU DO NOT AGREE WITH THE TERMS OF THIS PRIVACY POLICY, PLEASE
              DO NOT ACCESS THIS WEBSITE OR USE OUR SERVICES.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
