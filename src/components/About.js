import React from 'react';
import { Container, Typography, Box } from '@mui/material';
import './About';

const About = () => {
  return (
    <Box className="about-container">
      <Container maxWidth={false} className="content">
        
        <Typography
          variant="h2"
          component="h1"
          gutterBottom
          sx={{
            background: 'linear-gradient(45deg, #FF6A95, #FF1E56)', // pink gradient
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 700,
            textShadow: '2px 2px 6px rgba(255, 30, 86, 0.6)',
            letterSpacing: '1px',
            mb: 2,
          }}
        >
         
        </Typography>

        <Typography
          variant="h5"
          component="p"
          gutterBottom
          sx={{
            color: '#ff4d6d',
            fontWeight: 600,
            fontStyle: 'italic',
            mb: 3,
            letterSpacing: '0.05em',
            textShadow: '1px 1px 3px rgba(255, 77, 109, 0.8)',
          }}
        >
          Advancing Early Detection through Innovation and Care
        </Typography>

        <Typography variant="body1" component="p" gutterBottom>
          Breast cancer remains the most common cancer among women globally, affecting millions each year. Early detection dramatically increases survival rates, yet many face barriers to timely diagnosis. Our platform leverages state-of-the-art artificial intelligence and medical expertise to provide accessible, accurate, and early detection solutions for breast cancer.
        </Typography>

        <Typography
          variant="h5"
          component="p"
          gutterBottom
          sx={{
            color: '#ff4d6d',
            fontWeight: 600,
            mt: 4,
            mb: 2,
            borderBottom: '2px solid #ff4d6d',
            paddingBottom: '6px',
            letterSpacing: '0.07em',
          }}
        >
          Importance of Early Detection & Preventive Care
        </Typography>

        <Typography variant="body1" component="ul">
          <li>Regular mammograms and clinical exams remain the gold standard in early detection.</li>
          <li>Self-examination empowers individuals to recognize warning signs early.</li>
          <li>Genetic testing and counseling provide insights for high-risk individuals.</li>
          <li>Healthy lifestyle choices, including balanced nutrition and exercise, lower risk factors.</li>
        </Typography>

        <Box className="mission-text">
          <Typography
            variant="h4"
            gutterBottom
            sx={{
              background: 'linear-gradient(90deg, #ff4d6d, #ff1e56)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: 700,
              letterSpacing: '0.05em',
              mb: 2,
              textShadow: '1px 1px 5px rgba(255, 30, 86, 0.7)',
            }}
          >
            Our Mission
          </Typography>

          <Typography variant="body1" paragraph>
            We are dedicated to transforming breast cancer detection through cutting-edge technology, compassionate care, and education. Our mission is to make early detection accessible to all, enabling timely interventions that save lives and improve outcomes. Together, we strive to empower every individual with the tools and knowledge needed to face breast cancer confidently and proactively.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default About;
