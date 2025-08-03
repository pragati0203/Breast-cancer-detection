import React from "react";
import { useLocation, Link as RouterLink } from "react-router-dom";
import { Container, Typography, Box, Button } from "@mui/material";
const Result = () => {
  const location = useLocation();
  const result = location.state?.result || "No result available";
  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Analysis Result
        </Typography>
        <Typography variant="body1" paragraph>
          {result}
        </Typography>
        <Typography variant="body1" paragraph>
          Remember, this is an AI-based prediction and should not be considered
          a medical diagnosis. Please consult with a healthcare professional for
          proper evaluation and advice.
        </Typography>
        <Button
          variant="contained"
          color="primary"
          component={RouterLink}
          to="/detection"
        >
          Analyze Another Image
        </Button>
      </Box>
    </Container>
  );
};
export default Result;
