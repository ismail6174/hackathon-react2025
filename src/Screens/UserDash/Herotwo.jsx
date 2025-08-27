import { Box, Typography, Button } from "@mui/material";

export default function Herotwo() {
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
        src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
        alt="Delicious Food"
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
            transform: "scale(1.08)", // slight zoom on hover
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
          bgcolor: "rgba(0,0,0,0.5)", // semi-transparent black
          zIndex: 1,
        }}
      />

      {/* Overlay Content */}
      <Box sx={{ maxWidth: "800px", px: 2, zIndex: 2 }}>
        <Typography
          variant="h2"
          sx={{
            fontWeight: "bold",
            mb: 2,
            fontSize: { xs: "2rem", md: "3.5rem" },
          }}
        >
          Fresh & Delicious Meals at{" "}
          <span style={{ color: "#FF9800" }}>Food Hub</span>
        </Typography>

        <Typography
          variant="h6"
          sx={{
            mb: 4,
            fontSize: { xs: "1rem", md: "1.3rem" },
            color: "rgba(255,255,255,0.85)",
          }}
        >
          Satisfy your cravings with our tasty dishes, delivered straight to you 🍔🍕
        </Typography>

        {/* Buttons */}
        <Box display="flex" gap={2} justifyContent="center" flexWrap="wrap">
          <Button
            variant="contained"
            sx={{
              bgcolor: "#FF9800",
              color: "#fff",
              "&:hover": { bgcolor: "#e68900" },
              px: 3,
              py: 1.2,
              borderRadius: "8px",
              fontWeight: "bold",
            }}
          >
            Show Menu
          </Button>
          <Button
            variant="outlined"
            sx={{
              borderColor: "#FF9800",
              color: "#FF9800",
              "&:hover": { borderColor: "#e68900", color: "#e68900" },
              px: 3,
              py: 1.2,
              borderRadius: "8px",
              fontWeight: "bold",
            }}
          >
            Order Now
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
