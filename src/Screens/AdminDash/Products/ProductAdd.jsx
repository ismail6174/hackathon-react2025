import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
} from "@mui/material";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../../config/firebase"; 
import { toast } from "react-toastify";
import MiniDrawer from "../../../Components/Drawer/Drawer";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
    const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    image: "",
  });

  const categories = ["Burgers","Cakes", "Donuts", "Brownies", "Cookies", "Pastries"];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "products"), {
        ...formData,
        price: parseFloat(formData.price), // ensure price is number
        createdAt: new Date(),
      });

      toast.success("✅ Product added successfully!");
      setFormData({
        name: "",
        category: "",
        price: "",
        description: "",
        image: "",
      });
      navigate("/menu/list")
    } catch (error) {
      console.error("Error adding product:", error);
      toast.error("❌ Failed to add product");
    }
  };

  return (
    <>
    <MiniDrawer/>
    <Box
      sx={{
          display: "flex",
          justifyContent: "center",
          mt: 15,
          px: 2,
        }}
        >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          width: "100%",
          maxWidth: 600,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h5"
          align="center"
          fontWeight="bold"
          sx={{ mb: 3, color: "#263238" }}
        >
          Add <span style={{ color: "#FF9800" }}>Product</span>
        </Typography>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <TextField
            label="Product Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            fullWidth
            required
            />

          <TextField
            select
            label="Category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            fullWidth
            required
            >
            {categories.map((cat, i) => (
                <MenuItem key={i} value={cat}>
                {cat}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Price (PKR)"
            name="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            fullWidth
            required
            />

          <TextField
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            fullWidth
            multiline
            rows={3}
            />

          <TextField
            label="Image URL"
            name="image"
            value={formData.image}
            onChange={handleChange}
            fullWidth
            />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
                mt: 2,
                bgcolor: "#FF9800",
                fontWeight: "bold",
              "&:hover": { bgcolor: "#e68900" },
            }}
          >
            Add Product
          </Button>
        </form>
      </Paper>
    </Box>
            </>
  );
}
