import React from "react";
import { Box, Grid } from "@mui/material";
import Sidebar from "../admin/Sidebar";
import Topbar from "../admin/Topbar";
import { Outlet } from "react-router-dom";

const drawerWidth = 280; // Keep this consistent with Sidebar and Topbar

const Adminlayout = () => {
  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* Topbar positioned at the top of the layout */}
      <Topbar />

      {/* Grid layout: Sidebar and Main Content */}
      <Grid container>
        {/* Sidebar Grid (fixed width) */}
        <Grid item sx={{ width: drawerWidth }}>
          <Sidebar />
        </Grid>

        {/* Main Content Grid */}
        <Grid item xs sx={{ ml: `${drawerWidth}px` }}>
          <Box sx={{ p: 3 }}>
            <Outlet />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Adminlayout;
