// HeroSection.jsx
import React from "react";
import { Box, Button } from "@mui/material";
import "./Home.css";

const HeroSection = () => {
  return (
    <Box className="home-container" id="hero">
      <Box className="content-box">
        <div className="badge">AI for Health</div>
        <h2>Empowering Early Detection</h2>
        <p>
          Our advanced AI-driven system is designed to help identify breast cancer at an early stage,
          improving outcomes and saving lives. Join us in revolutionizing healthcare through technology.
        </p>
        <div className="action-buttons">
          <Button className="btn-primary">Get Started</Button>
          <Button className="btn-outline">Learn More</Button>
        </div>
      </Box>
    </Box>
  );
};

export default HeroSection;
