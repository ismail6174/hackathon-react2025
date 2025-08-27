import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
} from "@mui/material";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../../config/firebase";
import { toast } from "react-toastify";
import MiniDrawer from "../../../Components/Drawer/Drawer";
import { useNavigate } from "react-router-dom";

export default function AddBranch() {
    const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    manager: "",
    phone: "",
    email: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "branches"), {
        ...formData,
        createdAt: new Date(),
      });
      toast.success("✅ Branch added successfully!");
      setFormData({
        name: "",
        location: "",
        manager: "",
        phone: "",
        email: "",
      });
      navigate("/branches/list")
    } catch (error) {
      console.error("Error adding branch:", error);
      toast.error("❌ Failed to add branch");
    }
  };

  return (
    <>
      <MiniDrawer />
      <Box
        sx={{
          mt: 15,
          px: 2,
          ml: { sm: "240px" }, // drawer spacing
        }}
      >
        <Paper sx={{ p: 4, maxWidth: 600, borderRadius: 3 }}>
          <Typography variant="h5" align="center" fontWeight="bold" sx={{ mb: 3 }}>
            Add <span style={{ color: "#FF9800" }}>Branch</span>
          </Typography>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <TextField
              label="Branch Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              fullWidth
              required
            />
            <TextField
              label="Location / Address"
              name="location"
              value={formData.location}
              onChange={handleChange}
              fullWidth
              required
            />
            <TextField
              label="Manager Name"
              name="manager"
              value={formData.manager}
              onChange={handleChange}
              fullWidth
              required
            />
            <TextField
              label="Phone Number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              type="tel"
              fullWidth
              required
            />
            <TextField
              label="Email (Optional)"
              name="email"
              value={formData.email}
              onChange={handleChange}
              type="email"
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
              Add Branch
            </Button>
          </form>
        </Paper>
      </Box>
    </>
  );
}
