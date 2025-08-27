import React from "react";
import { AppBar, Toolbar, Typography, Box, Button } from "@mui/material";
import { NavLink, useNavigate } from "react-router-dom";
import FastfoodIcon from "@mui/icons-material/Fastfood";
import LogoutIcon from "@mui/icons-material/Logout";
import { toast } from "react-toastify";   // ✅ import toast
import { useAuth } from "../../hooks/useAuth";

export default function CustomAppBar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();  // ✅ must actually clear auth
      toast.info("Logged out successfully 👋");
      navigate("/login");  // ✅ better to redirect to login, not "/"
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Failed to logout");
    }
  };

  return (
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
          onClick={() => navigate("/")}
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
          {user && (
            <Button onClick={handleLogout} sx={{ color: "#FF9800" }}>
              <LogoutIcon />
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
