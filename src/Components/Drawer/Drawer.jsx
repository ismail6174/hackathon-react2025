import * as React from 'react';
import { styled, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import MuiDrawer from '@mui/material/Drawer';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import CssBaseline from '@mui/material/CssBaseline';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import AccountCircle from '@mui/icons-material/AccountCircle';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Logout from '@mui/icons-material/Logout';
import Person from '@mui/icons-material/Person';
import { useNavigate } from 'react-router-dom';
import Collapse from '@mui/material/Collapse';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';

// Icons
import DashboardIcon from "@mui/icons-material/Dashboard";
import FastfoodIcon from "@mui/icons-material/Fastfood";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import StoreIcon from "@mui/icons-material/Store";
import PeopleIcon from "@mui/icons-material/People";
import PersonIcon from "@mui/icons-material/Person";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import CampaignIcon from "@mui/icons-material/Campaign";
import SettingsIcon from "@mui/icons-material/Settings";

const drawerWidth = 260;

const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: 'hidden',
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: 'hidden',
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

// Drawer Header
const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  padding: theme.spacing(0, 1),
  backgroundColor: '#263238', // Navy
  color: '#FF9800',           // Orange
  ...theme.mixins.toolbar,
}));

// AppBar
const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  backgroundColor: '#263238', // Navy
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  variants: [
    {
      props: ({ open }) => open,
      style: {
        marginLeft: drawerWidth,
        width: `calc(100% - ${drawerWidth}px)`,
        transition: theme.transitions.create(['width', 'margin'], {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.enteringScreen,
        }),
      },
    },
  ],
}));

// Drawer
const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme }) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
    '& .MuiDrawer-paper': {
      backgroundColor: '#1E272E', // Dark Navy for drawer bg
      color: '#fff',
    },
    variants: [
      {
        props: ({ open }) => open,
        style: {
          ...openedMixin(theme),
          '& .MuiDrawer-paper': openedMixin(theme),
        },
      },
      {
        props: ({ open }) => !open,
        style: {
          ...closedMixin(theme),
          '& .MuiDrawer-paper': closedMixin(theme),
        },
      },
    ],
  }),
);

export default function MiniDrawer() {
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const profileMenuOpen = Boolean(anchorEl);
  const [openItems, setOpenItems] = React.useState({});
  const navigate = useNavigate();

  const handleDrawerOpen = () => setOpen(true);
  const handleDrawerClose = () => setOpen(false);

  const handleProfileMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleProfileMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    localStorage.removeItem("userId");
    navigate("/");
  };

  const handleProfile = () => navigate("/settings/profile");

  const handleItemClick = (text) => {
    if (open) {
      const newState = {};
      Object.keys(openItems).forEach(key => (newState[key] = false));
      newState[text] = !openItems[text];
      setOpenItems(newState);
    } else {
      navigate(getDefaultPath(text));
    }
  };

  // const getDefaultPath = (text) => {
  //   const item = items.find(i => i.text === text);
  //   return item ? item.subItems[0].path : '/';
  // };

  // Drawer Items
  const items = [
    
    {
      text: "Menu Management",
      icon: <FastfoodIcon sx={{ color: "#FF9800" }} />,
      subItems: [
        { text: "Add Menu", path: "/menu/add" },
        { text: "Menu List", path: "/menu/list" },
      ],
    },
     {
      text: "Branches",
      icon: <StoreIcon sx={{ color: "#FF9800" }} />,
      subItems: [
        { text: "Add Branch", path: "/branches/add" },
        { text: "Branch List", path: "/branches/list" },
        { text: "Branch Managers", path: "/branches/managers" },
      ],
    },
    {
      text: "Orders",
      icon: <ShoppingCartIcon sx={{ color: "#FF9800" }} />,
      subItems: [
        { text: "New Orders", path: "/orders/new" },
        { text: "Order History", path: "/orders/history" },
      ],
    },
   
    {
      text: "Staff Management",
      icon: <PeopleIcon sx={{ color: "#FF9800" }} />,
      subItems: [
        { text: "Add Staff", path: "/staff/add" },
        { text: "Staff List", path: "/staff/list" },
      ],
    },
    {
      text: "Customers",
      icon: <PersonIcon sx={{ color: "#FF9800" }} />,
      subItems: [
        { text: "Customer List", path: "/customers/list" },
        { text: "Feedback / Reviews", path: "/customers/feedback" },
      ],
    },
    {
      text: "Finance",
      icon: <AttachMoneyIcon sx={{ color: "#FF9800" }} />,
      subItems: [
        { text: "Sales Report", path: "/finance/sales" },
        { text: "Expenses", path: "/finance/expenses" },
        { text: "Profit / Loss", path: "/finance/profit-loss" },
      ],
    },
    {
      text: "Marketing",
      icon: <CampaignIcon sx={{ color: "#FF9800" }} />,
      subItems: [
        { text: "Promotions", path: "/marketing/promotions" },
        { text: "Discount Coupons", path: "/marketing/coupons" },
      ],
    },
    {
      text: "Settings",
      icon: <SettingsIcon sx={{ color: "#FF9800" }} />,
      subItems: [
        { text: "Profile", path: "/settings/profile" },
        { text: "System Settings", path: "/settings/system" },
      ],
    },
  ];

  return (
    <Box sx={{ display: 'flex', margin: 0 }}>
      <CssBaseline />
      {/* AppBar */}
      <AppBar position="fixed" open={open}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={[{ marginRight: 5 }, open && { display: 'none' }]}
          >
            <MenuIcon sx={{ color: "#FF9800" }} />
          </IconButton>
          <Typography
            variant="h5"
            noWrap
            component="div"
            sx={{
              flexGrow: 1,
              fontWeight: 'bold',
              fontFamily: 'Poppins, sans-serif',
              color: '#FF9800',
              letterSpacing: '.5px',
            }}
          >
            Food Hub Admin Panel
          </Typography>

          {/* Profile Icon */}
          <IconButton
            size="large"
            edge="end"
            onClick={handleProfileMenuOpen}
            color="inherit"
          >
            <AccountCircle fontSize="large" sx={{ color: "#FF9800" }} />
          </IconButton>

          {/* Profile Menu */}
          <Menu
            id="profile-menu"
            anchorEl={anchorEl}
            open={profileMenuOpen}
            onClose={handleProfileMenuClose}
          >
            <MenuItem onClick={handleProfile}>
              <Person fontSize="small" sx={{ color: "#263238" }} />
              Profile
            </MenuItem>
            <Divider />
            <MenuItem onClick={handleLogout}>
              <Logout fontSize="small" sx={{ color: "#263238" }} />
              Logout
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Drawer */}
      <Drawer variant="permanent" open={open}>
        <DrawerHeader>
          <IconButton onClick={handleDrawerClose} sx={{ color: "#FF9800" }}>
            {theme.direction === 'rtl' ? <ChevronRightIcon /> : <ChevronLeftIcon />}
          </IconButton>
        </DrawerHeader>
        <Divider />
        <List>
          {items.map(({ text, icon, subItems }) => (
            <div key={text}>
              <ListItem disablePadding sx={{ display: 'block' }}>
                <ListItemButton
                  onClick={() => handleItemClick(text)}
                  sx={[
                    { minHeight: 48, px: 2.5 },
                    open ? { justifyContent: 'initial' } : { justifyContent: 'center' },
                  ]}
                >
                  <ListItemIcon
                    sx={[
                      { minWidth: 0, justifyContent: 'center' },
                      open ? { mr: 3 } : { mr: 'auto' },
                    ]}
                  >
                    {icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={text}
                    sx={[{ color: "#fff" }, open ? { opacity: 1 } : { opacity: 0 }]}
                  />
                  {open && (openItems[text] ? <ExpandLess /> : <ExpandMore />)}
                </ListItemButton>
              </ListItem>
              {open && (
                <Collapse in={openItems[text]} timeout="auto" unmountOnExit>
                  <List component="div" disablePadding>
                    {subItems.map((subItem) => (
                      <ListItemButton
                        key={subItem.text}
                        sx={{ pl: 4 }}
                        onClick={() => navigate(subItem.path)}
                      >
                        <ListItemText
                          primary={subItem.text}
                          sx={{ color: "#b0bec5" }}
                        />
                      </ListItemButton>
                    ))}
                  </List>
                </Collapse>
              )}
            </div>
          ))}
        </List>
      </Drawer>
    </Box>
  );
}
