import React, { useEffect } from "react";
import { Box, Grid } from "@mui/material";
import Sidebar from "../admin/Sidebar";
import Topbar from "../admin/Topbar";
import { Outlet, useNavigate } from "react-router-dom";

const drawerWidth = 280; // Keep this consistent with Sidebar and Topbar

const Adminlayout = () => {
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    const role = localStorage.getItem("role");
    if (token && role === "admin") {
      return;
    } else {
      navigate("/");
    }
  }, []);
  return (
    <Box sx={{ display: "flex" }}>
      {/* Sidebar - fixed width */}
      <Sidebar />

      {/* Main Content */}
      <Box sx={{ flexGrow: 1 }}>
        <Topbar />
        <Box sx={{ p: 3 }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default Adminlayout;
