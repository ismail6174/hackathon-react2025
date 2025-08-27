import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
} from "@mui/material";
import FastfoodIcon from "@mui/icons-material/Fastfood";
import LogoutIcon from "@mui/icons-material/Logout";
import { toast } from "react-toastify";
import { useNavigate, NavLink } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useEffect, useState } from "react";
import axios from "axios";
// import Hero from "./UserDash/Herotwo";
import Menu from "./UserDash/Menu";
import Hero from "./UserDash/Hero";
import Herotwo from "./UserDash/Herotwo";
import About from "./UserDash/About";
import Branches from "./UserDash/Branches";

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [products, setProducts] = useState([]);

  const handleLogout = async () => {
    try {
      await logout();
      toast.info("Logged out successfully 👋");
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Failed to logout");
    }
  };

  return (
    <Box className="min-h-screen" sx={{ bgcolor: "#F5F5F5" }}>
      {/* Navbar */}
      <AppBar position="static" sx={{ bgcolor: "#263238" }}>
        <Toolbar
          sx={{ minHeight: { xs: 60, md: 80 } }}
          className="flex justify-between p-5"
        >
          {/* Logo + Title */}
          <Box
            display="flex"
            alignItems="center"
            sx={{ cursor: "pointer" }}
            onClick={() => navigate("/dashboard")}
          >
            <FastfoodIcon sx={{ mr: 1, color: "#FF9800" }} />
            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                color: "#FF9800",
                fontFamily: "Poppins, sans-serif",
              }}
            >
              Food Hub
            </Typography>
          </Box>

          {/* Nav Links */}
          <Box className="flex items-center gap-4">
            <Button component={NavLink} to="/dashboard" sx={{ color: "#FF9800" }}>
              Dashboard
            </Button>
            <Button component={NavLink} to="/products" sx={{ color: "#FF9800" }}>
              Products
            </Button>
            <Button component={NavLink} to="/orders" sx={{ color: "#FF9800" }}>
              Orders
            </Button>

            {/* Logout */}
            <Button onClick={handleLogout} sx={{ color: "#FF9800" }}>
              <LogoutIcon />
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Box p={4}>
        
       <Herotwo />

       <Menu/>

<About/>

<Branches/>
        
      </Box>
    </Box>
  );
}
