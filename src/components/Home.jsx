import React from "react";
import { Box, Button } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import AboutSection from "../components/AboutSection";
import HowItWorksSection from "../components/HowItWorksSection";
import { CTASection } from "../components/CTASection";
import Footer from "../components/Footer";
import "./Home.css";

const Home = () => {
  return (
    <Box>
       {/* Hero Section */}
  <Box className="home-container" id="hero">
    <Box className="content-box">
      <div className="badge">🎗 AI Powered Diagnosis</div>
      <h1 className="early-detection-hover">Early Detection Saves Lives</h1>
      <p>
        Use our advanced AI system to detect breast cancer early and access
        life-saving information and support.
      </p>
      <div className="action-buttons">
        <Button
          className="btn-primary"
          variant="contained"
          component={RouterLink}
          to="/detection"
        >
          Start Detection
        </Button>
        <Button
          className="btn-outline"
          variant="outlined"
          component={RouterLink}
          to="/login"
        >
          Login
        </Button>
      </div>
    </Box>
  
      </Box>
    

      {/* About the mission */}
      <AboutSection />

      {/* How AI Works Section */}
      <HowItWorksSection />

      {/* Call to Action */}
      <CTASection />

      {/* Footer */}
      <Footer />
    </Box>
  );
};

export default Home;
