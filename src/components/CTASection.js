import React from 'react';
import './CTASection.css';

export const CTASection = () => {
  return (
    <section className="cta-section">
      <div className="cta-content">
        <h2 className="cta-heading">
          Ready to Take Control of Your Health?
        </h2>
        <p className="cta-subtext">
          Join thousands of women who trust our AI-powered screening technology for early detection and peace of mind.
        </p>
        <div className="cta-button-wrapper">
          <button className="cta-button">
            Get Started Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
