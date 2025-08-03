import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { styled } from "@mui/material/styles";

// 1. Styled Link for routing
const StyledLink = styled(Link)({
  color: "white",
  textDecoration: "none",
  fontWeight: 600,
  fontSize: "1.2rem",
});

// 2. Glass-style AppBar
const GlassAppBar = styled(AppBar)({
  background: "rgba(255, 255, 255, 0.05)",
  backdropFilter: "blur(10px)",
  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
  borderBottom: "1px solid rgba(255, 255, 255, 0.18)",
});

// 3. Custom Button
const NavButton = styled(Button)({
  color: "#fff",
  fontWeight: 600,
  fontSize: "1rem",
  marginLeft: "1rem",
  textTransform: "none",
  "&:hover": {
    color: "#ff66aa",
    backgroundColor: "transparent",
  },
});

function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = (open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    setDrawerOpen(open);
  };

  const drawerList = () => (
    <div
      role="presentation"
      onClick={toggleDrawer(false)}
      onKeyDown={toggleDrawer(false)}
      style={{ width: 250, backgroundColor: "#fbeaff", height: "100%" }}
    >
      <List>
        {["About", "Symptoms", "Detection"].map((text) => (
          <ListItem
            button
            key={text}
            component="a"
            href={`#${text.toLowerCase()}`}
            sx={{
              padding: "1rem",
              "&:hover .MuiListItemText-primary": {
                color: "#a333c8",
              },
            }}
          >
            <ListItemText
              primary={text}
              primaryTypographyProps={{
                fontSize: "1.1rem",
                fontWeight: 600,
                color: "#6a0dad",
              }}
            />
          </ListItem>
        ))}
      </List>
    </div>
  );

  return (
    <GlassAppBar position="sticky">
      <Toolbar sx={{ px: 3 }}>
        <IconButton
          edge="start"
          color="inherit"
          aria-label="menu"
          onClick={toggleDrawer(true)}
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          <StyledLink to="/">🎀 Breast Cancer Detection</StyledLink>
        </Typography>
        <NavButton component={Link} to="/">Home</NavButton>
        <NavButton component={Link} to="/chat">Chat</NavButton>
      </Toolbar>
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
      >
        {drawerList()}
      </Drawer>
    </GlassAppBar>
  );
}

export default Header;
