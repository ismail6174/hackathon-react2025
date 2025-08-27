import { Box, Typography, Card, CardContent, CardMedia, Button } from "@mui/material";
import Slider from "react-slick";
import { useEffect, useState } from "react";

export default function Menu() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // ✅ Fixed image URLs with consistent dimensions
  const products = [
    {
      id: 1,
      name: "Classic Cheese Burger",
      price: 5.99,
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400&q=80"
    },
    {
      id: 2,
      name: "Pepperoni Pizza",
      price: 8.99,
      image: "https://images.unsplash.com/photo-1601924572145-de3f1a5d4d9e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400&q=80"
    },
    {
      id: 3,
      name: "Crispy Fried Chicken",
      price: 7.49,
      image: "https://images.unsplash.com/photo-1627308595181-1b927e422c89?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400&q=80"
    },
    {
      id: 4,
      name: "Fresh Veggie Salad",
      price: 4.99,
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400&q=80"
    },
    {
      id: 5,
      name: "Chocolate Donut",
      price: 2.5,
      image: "https://images.unsplash.com/photo-1606788075761-3f5f4c2e5c0c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400&q=80"
    },
    {
      id: 6,
      name: "French Fries",
      price: 3.49,
      image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400&q=80"
    },
    {
      id: 7,
      name: "Ice Cream Sundae",
      price: 4.25,
      image: "https://images.unsplash.com/photo-1629387094754-8fa40a7c4fa2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400&q=80"
    }
  ];

  // ✅ Slider settings with autoplay
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      { 
        breakpoint: 1024, 
        settings: { 
          slidesToShow: 2,
          dots: true
        } 
      },
      { 
        breakpoint: 600, 
        settings: { 
          slidesToShow: 1,
          dots: false
        } 
      }
    ]
  };

  // Only render slider on client side to avoid SSR issues
  if (!isClient) {
    return (
      <Box sx={{ py: 8, px: { xs: 2, md: 6 }, bgcolor: "#F5F5F5" }}>
        <Typography variant="h4" align="center" sx={{ fontWeight: "bold", mb: 6 }}>
          Loading menu...
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ py: 8, px: { xs: 2, md: 6 }, bgcolor: "#F5F5F5" }}>
      <Typography
        variant="h4"
        align="center"
        sx={{
          fontWeight: "bold",
          mb: 6,
          color: "#263238"
        }}
      >
        Our <span style={{ color: "#FF9800" }}>Menu</span>
      </Typography>

      <Slider {...settings}>
        {products.map((product) => (
          <Box key={product.id} sx={{ px: 1,py:4, height: "100%" }}>
            <Card
              sx={{
                borderRadius: "16px",
                boxShadow: 3,
                transition: "0.3s",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                "&:hover": { 
                  boxShadow: 6, 
                  transform: "translateY(-8px)" 
                }
              }}
            >
              <CardMedia
                component="img"
                height="200"
                image={product.image}
                alt={product.name}
                sx={{ 
                  objectFit: "cover",
                  width: "100%"
                }}
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1550547660-d9450f859349?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400&q=80";
                }}
              />
              <CardContent sx={{ 
                textAlign: "center", 
                flexGrow: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between"
              }}>
                <Box>
                  <Typography variant="h6" sx={{ 
                    color: "#FF9800", 
                    fontWeight: "bold",
                    minHeight: "64px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    {product.name}
                  </Typography>
                  <Typography color="textSecondary" sx={{ 
                    mb: 2, 
                    fontSize: "1.2rem",
                    fontWeight: "bold"
                  }}>
                    ${product.price}
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  sx={{
                    bgcolor: "#FF9800",
                    color: "#fff",
                    "&:hover": { bgcolor: "#e68900" },
                    borderRadius: "8px",
                    fontWeight: "bold",
                    padding: "10px 24px"
                  }}
                >
                  Order Now
                </Button>
              </CardContent>
            </Card>
          </Box>
        ))}
      </Slider>
    </Box>
  );
}