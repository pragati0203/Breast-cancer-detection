import React from 'react';
import { Heart, Shield, Users, Clock } from 'lucide-react';
import './AboutSection.css';

const AboutSection = () => {
  const stats = [
    { number: '99.2%', label: 'Detection Accuracy', icon: Shield },
    { number: '50K+', label: 'Lives Impacted', icon: Heart },
    { number: '24/7', label: 'Available Support', icon: Clock },
    { number: '100+', label: 'Medical Partners', icon: Users }
  ];

  return (
    <section className="about-section">
      <div className="gradient-bubble purple top-left"></div>
      <div className="gradient-bubble pink bottom-right"></div>

      <div className="about-container side-by-side">
        <div className="about-content">
          <div className="about-header">
            <div className="badge">Our Mission</div>
            <h2>
              Saving Lives Through <span className="gradient-text">Technology</span>
            </h2>
          </div>

          <p>
            Early detection is crucial in fighting breast cancer. Our AI-powered platform
            combines cutting-edge technology with medical expertise to provide accurate,
            accessible screening tools that can save lives.
          </p>
          <p>
            With over 90% of breast cancers being treatable when caught early, our mission is
            to make advanced detection technology available to everyone, everywhere.
          </p>
        </div>

        <div className="stats-grid side-layout">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="stat-box">
                <div className="stat-icon">
                  <Icon size={24} color="white" />
                </div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
