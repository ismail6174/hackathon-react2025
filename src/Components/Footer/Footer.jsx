import { Box, Grid, Typography, Link } from "@mui/material";
import FastfoodIcon from "@mui/icons-material/Fastfood";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#000", // solid black background
        color: "#fff",
        pt: 6,
        pb: 3,
        px: { xs: 2, md: 6 },
      }}
    >
      <Grid container spacing={6}>
        {/* Logo + About */}
        <Grid item xs={12} md={4}>
          <Box display="flex" alignItems="center" mb={2}>
            <FastfoodIcon sx={{ mr: 1, color: "#FF9800" }} />
            <Typography variant="h6" fontWeight="bold">
              Food Hub
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.85)" }}>
            Bringing families and friends together through fresh and delicious
            meals. From burgers to pizzas and desserts, Food Hub is your go-to
            destination for taste and quality.
          </Typography>
        </Grid>

        {/* Quick Links */}
        <Grid item xs={12} md={4}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
            Quick Links
          </Typography>
          <Box display="flex" flexDirection="column" gap={1}>
            <Link href="/menu" underline="hover" sx={{ color: "#fff" }}>
              Menu
            </Link>
            <Link href="/branches" underline="hover" sx={{ color: "#fff" }}>
              Branches
            </Link>
            <Link href="/orders" underline="hover" sx={{ color: "#fff" }}>
              Orders
            </Link>
            <Link href="/about" underline="hover" sx={{ color: "#fff" }}>
              About Us
            </Link>
          </Box>
        </Grid>

        {/* Contact Info */}
        <Grid item xs={12} md={4}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
            Contact Us
          </Typography>
          <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.85)" }}>
            📍 123 Food Street, Karachi, Pakistan
          </Typography>
          <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.85)" }}>
            📞 +92 300 1234567
          </Typography>
          <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.85)" }}>
            📧 support@foodhub.com
          </Typography>
        </Grid>
      </Grid>

      {/* Bottom Bar */}
      <Box
        textAlign="center"
        mt={6}
        pt={3}
        borderTop="1px solid rgba(255,255,255,0.2)"
      >
        <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)" }}>
          © {new Date().getFullYear()} Food Hub. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
}
