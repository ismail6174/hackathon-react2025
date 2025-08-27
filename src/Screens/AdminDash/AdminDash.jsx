import React, { useState } from "react";
import { Box, Grid, Card, CardContent, Typography, Menu, MenuItem, IconButton } from "@mui/material";
import MiniDrawer from "../../Components/Drawer/Drawer";
import { useNavigate } from "react-router-dom";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import FastfoodIcon from "@mui/icons-material/Fastfood";
import StoreIcon from "@mui/icons-material/Store";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PeopleIcon from "@mui/icons-material/People";
import PersonIcon from "@mui/icons-material/Person";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import CampaignIcon from "@mui/icons-material/Campaign";
import SettingsIcon from "@mui/icons-material/Settings";
import AssignmentIcon from "@mui/icons-material/Assignment";
import ReportIcon from "@mui/icons-material/Assessment";

// Dashboard modules mapping drawer items
const modules = [
  {
    title: "Menu Management",
    icon: <FastfoodIcon sx={{ fontSize: 40, color: "#FF9800" }} />,
    links: [
      { text: "Add Menu", path: "/menu/add" },
      { text: "Menu List", path: "/menu/list" },
    ],
  },
  {
    title: "Branches",
    icon: <StoreIcon sx={{ fontSize: 40, color: "#FF9800" }} />,
    links: [
      { text: "Add Branch", path: "/branches/add" },
      { text: "Branch List", path: "/branches/list" },
      { text: "Branch Managers", path: "/branches/managers" },
    ],
  },
  {
    title: "Orders",
    icon: <ShoppingCartIcon sx={{ fontSize: 40, color: "#FF9800" }} />,
    links: [
      { text: "New Orders", path: "/orders/new" },
      { text: "Order History", path: "/orders/history" },
    ],
  },
  {
    title: "Staff Management",
    icon: <PeopleIcon sx={{ fontSize: 40, color: "#FF9800" }} />,
    links: [
      { text: "Add Staff", path: "/staff/add" },
      { text: "Staff List", path: "/staff/list" },
    ],
  },
  {
    title: "Customers",
    icon: <PersonIcon sx={{ fontSize: 40, color: "#FF9800" }} />,
    links: [
      { text: "Customer List", path: "/customers/list" },
      { text: "Feedback / Reviews", path: "/customers/feedback" },
    ],
  },
  {
    title: "Finance",
    icon: <AttachMoneyIcon sx={{ fontSize: 40, color: "#FF9800" }} />,
    links: [
      { text: "Sales Report", path: "/finance/sales" },
      { text: "Expenses", path: "/finance/expenses" },
      { text: "Profit / Loss", path: "/finance/profit-loss" },
    ],
  },
  {
    title: "Marketing",
    icon: <CampaignIcon sx={{ fontSize: 40, color: "#FF9800" }} />,
    links: [
      { text: "Promotions", path: "/marketing/promotions" },
      { text: "Discount Coupons", path: "/marketing/coupons" },
    ],
  },
  {
    title: "Settings",
    icon: <SettingsIcon sx={{ fontSize: 40, color: "#FF9800" }} />,
    links: [
      { text: "Profile", path: "/settings/profile" },
      { text: "System Settings", path: "/settings/system" },
    ],
  },
];

const AdminDash = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const [activeModule, setActiveModule] = useState(null);

  const handleClick = (event, module) => {
    setAnchorEl(event.currentTarget);
    setActiveModule(module);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setActiveModule(null);
  };

  const handleNavigate = (path) => {
    navigate(path);
    handleClose();
  };

  return (
    <>
      <MiniDrawer />
      <Box
        sx={{
          mt: 10,
          ml: { sm: "260px" }, // match drawer width
          px: 3,
          py: 2,
        }}
      >
        <Typography variant="h4" fontWeight="bold" mb={3}>
          Admin <span style={{ color: "#FF9800" }}>Dashboard</span>
        </Typography>

        <Grid container spacing={3}>
          {modules.map((module, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  cursor: "pointer",
                  transition: "0.3s",
                  "&:hover": { transform: "scale(1.05)", boxShadow: 6 },
                  position: "relative",
                }}
              >
                <CardContent sx={{ textAlign: "center" }}>
                  {module.icon}
                  <Typography variant="h6" mt={1}>
                    {module.title}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Click menu icon for options
                  </Typography>
                  <IconButton
                    onClick={(e) => handleClick(e, module)}
                    sx={{ position: "absolute", top: 8, right: 8, color: "#FF9800" }}
                  >
                    <MoreVertIcon />
                  </IconButton>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
          {activeModule &&
            activeModule.links.map((link, idx) => (
              <MenuItem key={idx} onClick={() => handleNavigate(link.path)}>
                {link.text}
              </MenuItem>
            ))}
        </Menu>
      </Box>
    </>
  );
};

export default AdminDash;
