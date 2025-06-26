// Stafflayout.js
import React from "react";
import { Box } from "@mui/material";
import Sidebar from "../staff/Sidebar";
import Topbar from "../staff/Topbar";
import { Outlet } from "react-router-dom";

const drawerWidth = 280;

const Stafflayout = () => {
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

export default Stafflayout;
