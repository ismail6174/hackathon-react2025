import React, { useState } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Chip,
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Badge,
  TextField,
  InputAdornment,
  Tabs,
  Tab,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider
} from '@mui/material';
import {
  Search as SearchIcon,
  ShoppingCart as CartIcon,
  Menu as MenuIcon,
  AccountCircle,
  Favorite,
  FilterList
} from '@mui/icons-material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

// Mock data for menu items
const menuItems = [
  {
    id: 1,
    name: 'Zinger Burger',
    description: 'Crispy chicken fillet with special sauce',
    price: 450,
    discount: 20,
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1571091655789-405eb7a3a3a8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTB8fGJ1cmdlcnxlbnwwfHwwfHw%3D&auto=format&fit=crop&w=500&q=60'
  },
  {
    id: 2,
    name: 'French Fries',
    description: 'Crispy golden fries with seasoning',
    price: 150,
    discount: 10,
    category: 'Sides',
    image: 'https://images.unsplash.com/photo-1634034379073-f689b460a3fc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8NHx8ZnJlbmNoJTIwZnJpZXN8ZW58MHx8MHx8&auto=format&fit=crop&w=500&q=60'
  },
  {
    id: 3,
    name: 'Chicken Bucket',
    description: '8 pieces of crispy chicken with dip',
    price: 1200,
    discount: 15,
    category: 'Chicken',
    image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hpY2tlbiUyMGJ1Y2tldHxlbnwwfHwwfHw%3D&auto=format&fit=crop&w=500&q=60'
  },
  {
    id: 4,
    name: 'Chocolate Shake',
    description: 'Creamy chocolate milkshake',
    price: 250,
    discount: 0,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8bWlsa3NoYWtlfGVufDB8fDB8fA%3D%3D&auto=format&fit=crop&w=500&q=60'
  },
  {
    id: 5,
    name: 'Grilled Wrap',
    description: 'Grilled chicken with fresh veggies',
    price: 380,
    discount: 5,
    category: 'Wraps',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8NXx8d3JhcHxlbnwwfHwwfHw%3D&auto=format&fit=crop&w=500&q=60'
  },
  {
    id: 6,
    name: 'Ice Cream Sundae',
    description: 'Vanilla ice cream with chocolate sauce',
    price: 200,
    discount: 0,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8NXx8aWNlJTIwY3JlYW18ZW58MHx8MHx8&auto=format&fit=crop&w=500&q=60'
  }
];

const categories = ['All', 'Burgers', 'Chicken', 'Sides', 'Wraps', 'Beverages', 'Desserts'];

// Create a theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#ff6b00',
    },
    secondary: {
      main: '#2e7d32',
    },
  },
});

const UserDashboard = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cartItems, setCartItems] = useState(3);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const handleCategoryChange = (event, newValue) => {
    setSelectedCategory(newValue);
  };

  const filteredItems = selectedCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const handleAddToCart = (item) => {
    setCartItems(prev => prev + 1);
    // In a real app, you would add the item to your cart state/context
  };

  const toggleDrawer = (open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }
    setMobileDrawerOpen(open);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ flexGrow: 1 }}>
        {/* Navbar */}
        <AppBar position="static" color="default" elevation={1}>
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2, display: { md: 'none' } }}
              onClick={toggleDrawer(true)}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold', color: '#ff6b00' }}>
              TastyFranchise
            </Typography>
            <Box sx={{ display: { xs: 'none', md: 'block' } }}>
              <Button color="inherit">Home</Button>
              <Button color="inherit">Menu</Button>
              <Button color="inherit">Offers</Button>
              <Button color="inherit">Locations</Button>
            </Box>
            <IconButton size="large" aria-label="show cart items" color="inherit">
              <Badge badgeContent={cartItems} color="primary">
                <CartIcon />
              </Badge>
            </IconButton>
            <IconButton
              size="large"
              edge="end"
              aria-label="account of current user"
              aria-haspopup="true"
              color="inherit"
            >
              <AccountCircle />
            </IconButton>
          </Toolbar>
        </AppBar>

        {/* Mobile Drawer */}
        <Drawer
          anchor="left"
          open={mobileDrawerOpen}
          onClose={toggleDrawer(false)}
        >
          <Box
            sx={{ width: 250 }}
            role="presentation"
            onClick={toggleDrawer(false)}
            onKeyDown={toggleDrawer(false)}
          >
            <Typography variant="h6" sx={{ p: 2, fontWeight: 'bold', color: '#ff6b00' }}>
              TastyFranchise
            </Typography>
            <Divider />
            <List>
              <ListItem button>
                <ListItemIcon>
                  <MenuIcon />
                </ListItemIcon>
                <ListItemText primary="Menu" />
              </ListItem>
              <ListItem button>
                <ListItemIcon>
                  <Favorite />
                </ListItemIcon>
                <ListItemText primary="Offers" />
              </ListItem>
              <ListItem button>
                <ListItemIcon>
                  <FilterList />
                </ListItemIcon>
                <ListItemText primary="Locations" />
              </ListItem>
            </List>
          </Box>
        </Drawer>

        {/* Hero Section */}
        <Box 
          sx={{ 
            background: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8cGl6emF8ZW58MHx8MHx8&auto=format&fit=crop&w=1200&q=60)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            color: 'white',
            py: 10,
            textAlign: 'center'
          }}
        >
          <Container maxWidth="md">
            <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
              Delicious Food, Delivered Fast
            </Typography>
            <Typography variant="h6" sx={{ mb: 4 }}>
              Explore our menu and place your order for a quick delivery or pickup
            </Typography>
            <TextField
              variant="outlined"
              placeholder="Search for food..."
              fullWidth
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
              sx={{ 
                backgroundColor: 'white',
                borderRadius: 1,
                maxWidth: 500,
                margin: '0 auto'
              }}
            />
          </Container>
        </Box>

        {/* Menu Section */}
        <Container sx={{ py: 4 }}>
          <Typography variant="h4" component="h2" gutterBottom align="center" sx={{ fontWeight: 'bold', mb: 3 }}>
            Our Menu
          </Typography>
          
          {/* Category Tabs */}
          <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
            <Tabs 
              value={selectedCategory} 
              onChange={handleCategoryChange}
              variant="scrollable"
              scrollButtons="auto"
              allowScrollButtonsMobile
            >
              {categories.map(category => (
                <Tab key={category} label={category} value={category} />
              ))}
            </Tabs>
          </Box>
          
          {/* Menu Items Grid */}
          <Grid container spacing={3}>
            {filteredItems.map(item => (
              <Grid item key={item.id} xs={12} sm={6} md={4}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)' } }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={item.image}
                    alt={item.name}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                      <Typography variant="h6" component="h3" sx={{ fontWeight: 'bold' }}>
                        {item.name}
                      </Typography>
                      {item.discount > 0 && (
                        <Chip label={`${item.discount}% OFF`} color="primary" size="small" />
                      )}
                    </Box>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {item.description}
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Box>
                        {item.discount > 0 ? (
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold', mr: 1 }}>
                              Rs. {Math.round(item.price * (1 - item.discount/100))}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                              Rs. {item.price}
                            </Typography>
                          </Box>
                        ) : (
                          <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>
                            Rs. {item.price}
                          </Typography>
                        )}
                      </Box>
                      <Button 
                        variant="contained" 
                        size="small"
                        onClick={() => handleAddToCart(item)}
                      >
                        Add to Cart
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>

        {/* Footer */}
        <Box component="footer" sx={{ bgcolor: 'primary.main', color: 'white', py: 4, mt: 4 }}>
          <Container maxWidth="lg">
            <Grid container spacing={4}>
              <Grid item xs={12} sm={4}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  TastyFranchise
                </Typography>
                <Typography variant="body2">
                  The best franchise management system for food businesses. Order your favorite food online.
                </Typography>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Contact Us
                </Typography>
                <Typography variant="body2">
                  Email: info@tastyfranchise.com
                </Typography>
                <Typography variant="body2">
                  Phone: +1 234 567 8900
                </Typography>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Follow Us
                </Typography>
                <Box>
                  <IconButton sx={{ color: 'white' }}>
                    <i className="fab fa-facebook-f"></i>
                  </IconButton>
                  <IconButton sx={{ color: 'white' }}>
                    <i className="fab fa-twitter"></i>
                  </IconButton>
                  <IconButton sx={{ color: 'white' }}>
                    <i className="fab fa-instagram"></i>
                  </IconButton>
                </Box>
              </Grid>
            </Grid>
            <Typography variant="body2" align="center" sx={{ mt: 4 }}>
              © 2023 TastyFranchise. All rights reserved.
            </Typography>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default UserDashboard;