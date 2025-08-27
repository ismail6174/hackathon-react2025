import { Box, Typography } from "@mui/material";

export default function About() {
  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height: { xs: "70vh", md: "90vh" },
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      {/* Background Image with Hover Zoom */}
      <Box
        component="img"
        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80"
        alt="About Food Hub"
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 0,
          transition: "transform 3s ease",
          "&:hover": {
            transform: "scale(1.08)", // zoom on hover
          },
        }}
      />

      {/* Dark Overlay */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          bgcolor: "rgba(0,0,0,0.55)", // dark layer
          zIndex: 1,
        }}
      />

      {/* Overlay Content */}
      <Box sx={{ maxWidth: "800px", px: 2, zIndex: 2 }}>
        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            mb: 3,
            fontSize: { xs: "2rem", md: "3rem" },
          }}
        >
          About <span style={{ color: "#FF9800" }}>Food Hub</span>
        </Typography>

        <Typography
          variant="body1"
          sx={{
            mb: 2,
            fontSize: { xs: "1rem", md: "1.2rem" },
            lineHeight: 1.8,
            color: "rgba(255,255,255,0.9)",
          }}
        >
          At <b>Food Hub</b>, we believe that great food brings people together. 
          Our mission is to serve delicious, fresh, and high-quality meals that 
          satisfy your cravings and create memorable dining experiences. 🍔🍕
        </Typography>

        <Typography
          variant="body1"
          sx={{
            fontSize: { xs: "1rem", md: "1.2rem" },
            lineHeight: 1.8,
            color: "rgba(255,255,255,0.85)",
          }}
        >
          From burgers and pizzas to salads and desserts, our menu has something 
          for everyone. With multiple branches and dedicated teams, we ensure 
          that every meal is crafted with love and passion. Whether you dine in, 
          take away, or order online — Food Hub is here to make your day tastier!
        </Typography>
      </Box>
    </Box>
  );
}
