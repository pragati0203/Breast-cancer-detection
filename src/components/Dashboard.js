// Dashboard.jsx
import React from "react";
import { Box, Typography, Card, CardContent } from "@mui/material";

const Dashboard = () => {
  return (
    <Box sx={{ px: 3, py: 5 }}>
      <Typography variant="h4" sx={{ mb: 3, color: '#ff4d6d', fontWeight: '700' }}>Your Dashboard</Typography>

      <Card sx={{ mb: 2, backgroundColor: '#fff0f5' }}>
        <CardContent>
          <Typography variant="h6">Previous Analyses</Typography>
          <Typography variant="body2" color="text.secondary">List of recent diagnosis results...</Typography>
        </CardContent>
      </Card>

      <Card sx={{ backgroundColor: '#fff0f5' }}>
        <CardContent>
          <Typography variant="h6">Health Tips</Typography>
          <Typography variant="body2" color="text.secondary">• Self-examination monthly<br />• Routine screenings<br />• Stay informed about symptoms</Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Dashboard;
