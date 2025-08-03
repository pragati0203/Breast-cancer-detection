import React, { useState, useEffect } from "react";
import { Link as RouterLink, useNavigate, useLocation } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  useMediaQuery,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Tooltip,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import { useTheme } from "@mui/material/styles";

const Navbar = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsAuthenticated(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    navigate("/login");
  };

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  const navLinks = [
    { text: "Home", path: "/" },
    { text: "About", path: "/about" },
    { text: "Symptoms", path: "/symptoms" },
    { text: "Detection", path: "/detection" },
    { text: "Chat", path: "/chat" },
  ];

  if (isAuthenticated) {
    navLinks.push({ text: "Logout", action: handleLogout });
  } else {
    navLinks.push({ text: "Login", path: "/login" });
  }

  return (
    <>
      <AppBar
        position="sticky"
        sx={{
          background: "linear-gradient(90deg, #ff758c 0%, #ff7eb3 100%)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 4px 15px rgba(255, 105, 180, 0.4)",
        }}
      >
        <Toolbar>
          <LocalHospitalIcon
            sx={{
              mr: 1,
              color: "#ffe6f0",
              transition: "transform 0.3s ease",
              cursor: "pointer",
              "&:hover": { transform: "scale(1.2)" },
            }}
          />
          <Typography
            variant="h6"
            component={RouterLink}
            to="/"
            sx={{
              flexGrow: 1,
              textDecoration: "none",
              color: "white",
              fontWeight: "bold",
              fontFamily: "'Poppins', sans-serif",
              cursor: "pointer",
              "&:hover": { textDecoration: "underline" },
              transition: "all 0.3s ease",
            }}
          >
            Breast Cancer Detection
          </Typography>

          {isMobile ? (
            <>
              <IconButton
                color="inherit"
                edge="end"
                onClick={toggleDrawer(true)}
                sx={{
                  transition: "transform 0.3s ease",
                  "&:hover": { transform: "scale(1.2)" },
                  cursor: "pointer",
                }}
              >
                <MenuIcon />
              </IconButton>
              <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer(false)}>
                <Box
                  sx={{ width: 250 }}
                  role="presentation"
                  onClick={toggleDrawer(false)}
                  onKeyDown={toggleDrawer(false)}
                >
                  <List>
                    {navLinks.map(({ text, path, action }, index) => (
                      <ListItem
                        button
                        key={text}
                        component={path ? RouterLink : "button"}
                        to={path || undefined}
                        onClick={action}
                        sx={{
                          opacity: 0,
                          animation: `fadeIn 0.3s ease forwards`,
                          animationDelay: `${index * 0.1}s`,
                          cursor: "pointer",
                          fontWeight:
                            location.pathname === path ? "bold" : "normal",
                          color: location.pathname === path ? "#ff1e62" : "inherit",
                        }}
                      >
                        <ListItemText primary={text} />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              </Drawer>
            </>
          ) : (
            <Box sx={{ display: "flex", gap: 2 }}>
              {navLinks.map(({ text, path, action }) => {
                const isActive = location.pathname === path;
                const button = (
                  <Button
                    key={text}
                    color="inherit"
                    component={path ? RouterLink : "button"}
                    to={path || undefined}
                    onClick={action}
                    sx={{
                      fontWeight: isActive ? "bold" : 500,
                      fontFamily: "'Poppins', sans-serif",
                      textTransform: "none",
                      borderBottom: isActive ? "3px solid #ff1e62" : "3px solid transparent",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        borderBottom: "3px solid #ff1e62",
                        backgroundColor: "rgba(255, 255, 255, 0.1)",
                        transform: "scale(1.05)",
                      },
                      cursor: "pointer",
                    }}
                  >
                    {text}
                  </Button>
                );

                // Show tooltip on Logout/Login button for clarity
                if (text === "Logout" || text === "Login") {
                  return (
                    <Tooltip
                      key={text}
                      title={text === "Logout" ? "Sign out of your account" : "Sign in to your account"}
                      arrow
                    >
                      <span>{button}</span>
                    </Tooltip>
                  );
                }
                return button;
              })}
            </Box>
          )}
        </Toolbar>

        {/* Keyframes for fadeIn animation */}
        <style>{`
          @keyframes fadeIn {
            to {
              opacity: 1;
            }
          }
        `}</style>
      </AppBar>
    </>
  );
};

export default Navbar;
