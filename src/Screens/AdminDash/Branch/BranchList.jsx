import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  CircularProgress,
} from "@mui/material";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../../config/firebase";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import MiniDrawer from "../../../Components/Drawer/Drawer";

export default function BranchList() {
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchBranches = async () => {
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, "branches"));
      const branchesArray = [];
      querySnapshot.forEach((doc) => {
        branchesArray.push({ id: doc.id, ...doc.data() });
      });
      setBranches(branchesArray);
    } catch (error) {
      console.error("Error fetching branches:", error);
      toast.error("❌ Failed to fetch branches");
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this branch?")) {
      try {
        await deleteDoc(doc(db, "branches", id));
        toast.success("✅ Branch deleted successfully!");
        fetchBranches();
      } catch (error) {
        console.error("Error deleting branch:", error);
        toast.error("❌ Failed to delete branch");
      }
    }
  };

  useEffect(() => {
    fetchBranches();
  }, []);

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
        <Paper sx={{ p: 3, borderRadius: 3 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
              flexWrap: "wrap",
              gap: 1,
            }}
          >
            <Typography variant="h5" fontWeight="bold" color="#263238">
              Branch <span style={{ color: "#FF9800" }}>List</span>
            </Typography>
            <Button
              variant="contained"
              sx={{
                bgcolor: "#FF9800",
                fontWeight: "bold",
                "&:hover": { bgcolor: "#e68900" },
              }}
              onClick={() => navigate("/branches/add")}
            >
              Add Branch
            </Button>
          </Box>

          {loading ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 5 }}>
              <CircularProgress />
            </Box>
          ) : branches.length === 0 ? (
            <Typography align="center" sx={{ py: 5 }}>
              No branches found.
            </Typography>
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>#</TableCell>
                    <TableCell>Name</TableCell>
                    <TableCell>Location</TableCell>
                    <TableCell>Manager</TableCell>
                    <TableCell>Phone</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {branches.map((branch, index) => (
                    <TableRow key={branch.id}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell>{branch.name}</TableCell>
                      <TableCell>{branch.location}</TableCell>
                      <TableCell>{branch.manager}</TableCell>
                      <TableCell>{branch.phone}</TableCell>
                      <TableCell>{branch.email}</TableCell>
                      <TableCell>
                        <Button
                          variant="outlined"
                          color="error"
                          size="small"
                          onClick={() => handleDelete(branch.id)}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Paper>
      </Box>
    </>
  );
}
