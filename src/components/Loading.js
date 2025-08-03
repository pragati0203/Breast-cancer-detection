import React from "react";
import { CircularProgress, Typography, Box } from "@mui/material";

const Loading = () => (
  <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "50vh" }}>
    <CircularProgress sx={{ color: "#ff4d6d" }} />
    <Typography sx={{ mt: 2, color: '#ff4d6d', fontWeight: '500' }}>Analyzing... Please wait</Typography>
  </Box>
);

export default Loading;