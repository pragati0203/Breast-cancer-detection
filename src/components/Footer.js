import React from 'react';
import './Footer.css';

export const Footer = () => {
  const footerSections = [
    {
      title: 'About Us',
      links: ['Our Mission', 'Our Team', 'Research', 'Partnerships'],
    },
    {
      title: 'Services',
      links: ['AI Detection', 'Symptom Checker', 'Support Chat', 'Resources'],
    },
    {
      title: 'Support',
      links: ['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service'],
    },
    {
      title: 'Connect',
      links: ['Newsletter', 'Social Media', 'Blog', 'Events'],
    },
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {footerSections.map((section, idx) => (
            <div key={idx} className="footer-section">
              <h3 className="footer-title">{section.title}</h3>
              <ul className="footer-links">
                {section.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <a href="#" className="footer-link">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p>
            &copy; 2025 Breast Cancer Detection AI. All rights reserved. This platform is for informational purposes and should not replace professional medical advice.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
