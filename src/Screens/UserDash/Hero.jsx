// Hero.jsx
import { Box, Typography, Button, Container, TextField, InputAdornment } from "@mui/material";
import { Search } from "@mui/icons-material";

export default function Hero() {
  return (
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
        <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
          Explore our menu and place your order for quick delivery or pickup
        </Typography>
        <TextField
          variant="outlined"
          placeholder="Search for food..."
          fullWidth
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search sx={{ color: 'text.secondary' }} />
              </InputAdornment>
            ),
            sx: { 
              backgroundColor: 'white',
              borderRadius: 1,
            }
          }}
          sx={{ 
            maxWidth: 500,
            margin: '0 auto',
            '& .MuiOutlinedInput-root': {
              '& fieldset': {
                border: 'none',
              },
            }
          }}
        />
      </Container>
    </Box>
  );
}