import React from "react";
import { Box, Grid } from "@mui/material";
import Sidebar from "../doctor/Sidebar";
import Topbar from "../doctor/Topbar";
import { Outlet } from "react-router-dom";

const drawerWidth = 280; // Keep this consistent with Sidebar and Topbar

const Doctorlayout = () => {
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

export default Doctorlayout;
