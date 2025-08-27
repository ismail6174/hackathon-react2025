import { Box, Typography, Grid, Card, CardContent, CardMedia, Link } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import EmailIcon from "@mui/icons-material/Email";

const branches = [
  {
    id: 1,
    name: "Food Hub - Karachi",
    address: "123 Clifton Street, Karachi",
    phone: "+92 300 1234567",
    email: "karachi@foodhub.com",
    hours: "Mon-Sun: 11am - 11pm",
    map: "https://goo.gl/maps/ZpV5nXzX7JhYf6F87",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    name: "Food Hub - Lahore",
    address: "45 Mall Road, Lahore",
    phone: "+92 321 9876543",
    email: "lahore@foodhub.com",
    hours: "Mon-Sun: 12pm - 12am",
    map: "https://goo.gl/maps/kMwjzqQZikF2",
    image:
      "https://plus.unsplash.com/premium_photo-1661953124283-76d0a8436b87?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cmVzdGF1fGVufDB8fDB8fHww",
  },
  {
    id: 3,
    name: "Food Hub - Islamabad",
    address: "Blue Area, Islamabad",
    phone: "+92 333 6547890",
    email: "islamabad@foodhub.com",
    hours: "Mon-Fri: 10am - 10pm",
    map: "https://goo.gl/maps/mPThfQkqz3r",
    image:
      "https://www.foxrc.com/wp-content/uploads/2024/09/restaurants-concept-cdo-00.jpg",
  },
];

export default function Branches() {
  return (
    <Box sx={{ py: 10, px: { xs: 2, md: 10 }, bgcolor: "#f9f9f9" }}>
      {/* Section Heading */}
      <Typography
        variant="h4"
        align="center"
        sx={{ fontWeight: "bold", mb: 6 }}
      >
        Our <span style={{ color: "#FF9800" }}>Branches</span>
      </Typography>

      {/* Branch Cards */}
      <Grid container spacing={14}>
        {branches.map((branch) => (
          <Grid item xs={12} key={branch.id}>
            <Card
              sx={{
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: "0 12px 30px rgba(0,0,0,0.2)",
                },
                maxWidth: "900px",
                mx: "auto", // center the card
              }}
            >
              {/* Image (centered, not full width) */}
              <CardMedia
                component="img"
                image={branch.image}
                alt={branch.name}
                sx={{
                  width: "70%",
                  height: 250,
                  objectFit: "cover",
                  mx: "auto",
                  mt: 2,
                  borderRadius: "12px",
                }}
              />

              {/* Content Below */}
              <CardContent sx={{ textAlign: "center", px: 4 }}>
                <Typography variant="h5" fontWeight="bold" gutterBottom>
                  {branch.name}
                </Typography>

                {/* Orange Separator Line */}
                <Box
                  sx={{
                    width: 60,
                    height: 4,
                    bgcolor: "#FF9800",
                    mx: "auto",
                    mb: 2,
                    borderRadius: "2px",
                  }}
                />

                <Box display="flex" justifyContent="center" gap={1} mb={1}>
                  <LocationOnIcon sx={{ color: "#FF9800" }} />
                  <Typography variant="body2" color="text.secondary">
                    {branch.address}
                  </Typography>
                </Box>

                <Box display="flex" justifyContent="center" gap={1} mb={1}>
                  <PhoneIcon sx={{ color: "#FF9800" }} />
                  <Typography variant="body2" color="text.secondary">
                    {branch.phone}
                  </Typography>
                </Box>

                <Box display="flex" justifyContent="center" gap={1} mb={1}>
                  <EmailIcon sx={{ color: "#FF9800" }} />
                  <Typography variant="body2" color="text.secondary">
                    {branch.email}
                  </Typography>
                </Box>

                <Box display="flex" justifyContent="center" gap={1} mb={2}>
                  <AccessTimeIcon sx={{ color: "#FF9800" }} />
                  <Typography variant="body2" color="text.secondary">
                    {branch.hours}
                  </Typography>
                </Box>


                <Link
                  href={branch.map}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    color: "#FF9800",
                    fontWeight: "bold",
                    textDecoration: "none",
                    "&:hover": { textDecoration: "underline" },
                  }}
                >
                  📍 View on Map
                </Link>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
