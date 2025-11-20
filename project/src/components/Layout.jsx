import React from "react";
import {
  AppBar,
  Toolbar,
  Button,
  IconButton,
  Box,
  Menu,
  MenuItem,
} from "@mui/material";

import { Link, useNavigate, useLocation, Outlet } from "react-router-dom";

import HomeIcon from "@mui/icons-material/Home";
import InfoIcon from "@mui/icons-material/Info";
import WorkIcon from "@mui/icons-material/Work";
import MiscellaneousServicesIcon from "@mui/icons-material/MiscellaneousServices";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/DeleteForever";
import LogoutIcon from "@mui/icons-material/Logout";

import { useAuth } from '../auth/AuthContext.jsx'; 

const isActive = (location, path) =>
  location.pathname === path ? { color: "#ff4081" } : { color: "#ffffff" };

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  const { isLoggedIn, user, logout } = useAuth();

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    logout(() => navigate("/"));
    handleMenuClose();
  };

  return (
    <>
      {/* NAVBAR */}
      <AppBar
        position="static"
        className="bg-gradient-to-r from-indigo-500 to-purple-600 shadow-lg"
      >
        <Toolbar sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <Link to="/homepage">
            <IconButton sx={isActive(location, "/homepage")}>
              <HomeIcon />
            </IconButton>
          </Link>
          <Link to="/aboutme" style={{ textDecoration: "none" }}>
            <Button sx={isActive(location, "/aboutme")} startIcon={<InfoIcon />}>
              About Me
            </Button>
          </Link>

          <Link to="/projectspage" style={{ textDecoration: "none" }}>
            <Button sx={isActive(location, "/projectspage")} startIcon={<WorkIcon />}>
              Projects
            </Button>
          </Link>

          <Link to="/service" style={{ textDecoration: "none" }}>
            <Button sx={isActive(location, "/service")} startIcon={<MiscellaneousServicesIcon />}>
              Service
            </Button>
          </Link>

          <Link to="/contact" style={{ textDecoration: "none" }}>
            <Button sx={isActive(location, "/contact")} startIcon={<ContactMailIcon />}>
              Contact
            </Button>
          </Link>
          <Box sx={{ marginLeft: "auto", display: "flex", gap: 2 }}>
            {!isLoggedIn && (
              <>
                <Link to="/signin">
                  <Button sx={isActive(location, "/signin")}>Sign In</Button>
                </Link>

                <Link to="/signup">
                  <Button sx={isActive(location, "/signup")}>Sign Up</Button>
                </Link>
              </>
            )}
            {isLoggedIn && user._id && (
              <>
                <Link
                  to={`/user/${user._id}`} 
                  style={{ textDecoration: "none" }}
                >
                  <Button
                    sx={{ ...isActive(location, `/user/${user._id}`), color: "#fff" }} 
                    startIcon={<AccountCircleIcon />}
                  >
                    Profile
                  </Button>
                </Link>

                <Link
                  to={`/user/${user._id}/edit`} 
                  style={{ textDecoration: "none" }}
                >
                  <Button
                    sx={{ ...isActive(location, `/user/${user._id}/edit`), color: "#fff" }} 
                    startIcon={<EditIcon />}
                  >
                    Edit
                  </Button>
                </Link>
                <IconButton onClick={handleMenuOpen} sx={{ color: "#fff" }}>
                  <AccountCircleIcon fontSize="large" />
                </IconButton>

                <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
                  <MenuItem
                    component={Link}
                    to={`/user/${user._id}/delete`} 
                    onClick={handleMenuClose}
                  >
                    <DeleteIcon sx={{ mr: 1, color: "red" }} /> Delete Account
                  </MenuItem>

                  <MenuItem onClick={handleLogout}>
                    <LogoutIcon sx={{ mr: 1, color: "red" }} /> Logout
                  </MenuItem>
                </Menu>
              </>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      {/* CONTENT AREA */}
      <Box sx={{ padding: 3 }}>
        <Outlet />
      </Box>
    </>
  );
}
