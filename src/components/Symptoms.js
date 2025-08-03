import React from 'react';
import './Symptoms.css';
import { Box, Container, Typography } from '@mui/material';

const Symptoms = () => {
  const symptoms = [
    'Lump in the breast or underarm',
    'Change in the size, shape, or appearance of the breast',
    'Dimpling or puckering of the skin',
    'Nipple discharge that is not breast milk',
    'Redness or flaky skin in the nipple area or the breast',
    'Pain in any area of the breast',
    'Nipple pulling inward',
    'Swelling of part or all of the breast',
  ];

  return (
    <Box className="symptoms-container">
      <Container maxWidth="md">
        <Box className="content-paper">
          <Typography variant="h2" className="title">
            Recognizing Breast Cancer Symptoms
          </Typography>

          <Typography variant="body1" paragraph className="symptom-text">
            Early detection is key to successful treatment. Understanding the warning signs of breast cancer can help you act quickly and confidently.
          </Typography>

          <ul className="symptom-list">
            {symptoms.map((symptom, index) => (
              <li key={index}>{symptom}</li>
            ))}
          </ul>

          <Typography variant="body1" paragraph className="symptom-text">
            <strong>Stay Informed. Stay Empowered.</strong><br />
            Detecting changes in your breast tissue is vital. Our mission is to provide accessible AI-driven tools and awareness resources to help individuals make informed decisions about their health. If you notice any of these symptoms, consult a medical professional without delay.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Symptoms;
