import React from 'react';
import './HowItWorksSection.css';

export const HowItWorksSection = () => {
  const features = [
    {
      icon: "🧠",
      title: "Advanced AI Technology",
      description:
        "Our state-of-the-art deep learning algorithms trained on thousands of mammogram images to detect even the smallest abnormalities with precision.",
    },
    {
      icon: "⚡",
      title: "Instant Analysis",
      description:
        "Get results in minutes, not days. Our AI processes images quickly while maintaining the highest accuracy standards.",
    },
    {
      icon: "🎯",
      title: "Expert Validation",
      description:
        "The AI is rigorously tested, validated by medical experts, and constantly evolving with the latest research developments.",
    },
  ];

  return (
    <section className="how-it-works">
      <div className="container">
        {/* Main heading */}
        <div className="heading">
          <h2>How Our AI Works</h2>
          <p>
            Our system uses cutting-edge CNN (Convolutional Neural Network)
            models trained on diverse medical datasets to identify early signs
            of breast cancer from mammograms with exceptional accuracy.
          </p>
          <p className="subtext">
            The AI is rigorously tested, validated by medical experts, and
            constantly evolving with the latest research developments.
          </p>
        </div>

        {/* Features grid */}
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Process steps */}
        <div className="process-card">
          <h3>Our 3-Step Process</h3>
          <div className="steps-grid">
            <div className="step">
              <div className="step-number">1</div>
              <h4 className="step-title">Upload Image</h4>
              <p className="step-desc">
                Securely upload your mammogram image to our HIPAA-compliant platform.
              </p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h4 className="step-title">AI Analysis</h4>
              <p className="step-desc">
                Our advanced neural networks analyze the image for potential abnormalities.
              </p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h4 className="step-title">Get Results</h4>
              <p className="step-desc">
                Receive detailed analysis results with recommendations for next steps.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
