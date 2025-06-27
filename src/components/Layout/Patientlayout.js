// Stafflayout.js
import React, { useEffect } from "react";
import { Box } from "@mui/material";
import Sidebar from "../patient/Sidebar";
import Topbar from "../patient/Topbar";
import { Outlet, useNavigate } from "react-router-dom";

const drawerWidth = 280;

const Patientlayout = () => {
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    const role = localStorage.getItem("role");
    if (token && role === "patient") {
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

export default Patientlayout;
