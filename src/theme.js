import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#ff4c93", // vibrant pink
    },
    secondary: {
      main: "#f3e8ff", // soft violet background
    },
    background: {
      default: "#f8eaff", // page background
    },
  },
  typography: {
    fontFamily: `'Poppins', sans-serif`,
    h4: {
      fontWeight: 700,
      color: "#ff4c93",
    },
    body1: {
      color: "#333",
    },
  },
});

export default theme;
