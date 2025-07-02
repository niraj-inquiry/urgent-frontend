// Sidebar.js
import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Box,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import GroupIcon from "@mui/icons-material/Group";
import PetsIcon from "@mui/icons-material/Pets";
import HealingIcon from "@mui/icons-material/Healing";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import MedicalInformationIcon from "@mui/icons-material/MedicalInformation";
import ScienceIcon from "@mui/icons-material/Science";
import InventoryIcon from "@mui/icons-material/Inventory";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import SmsIcon from "@mui/icons-material/Sms";
import { useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import dvmVision from "../../../src/assets/dvmVision.png";
import dvmVisionIcon from "../../assets/dvmVisionLogo (2).png"

const drawerWidth = 280;

const menuItems = [
  { text: "Dashboard", icon: <DashboardIcon />, path: "/admin" },
  {
    text: "Staff Management",
    icon: <GroupIcon />,
    path: "/admin/staff-management",
  },
  {
    text: "Patient Management",
    icon: <PetsIcon />,
    path: "/admin/patient-management",
  },
  {
    text: "Diagnosis Management",
    icon: <HealingIcon />,
    path: "/admin/diagonosis-management",
  },
  {
    text: "Appointment",
    icon: <CalendarMonthIcon />,
    path: "/admin/appointment",
  },
  {
    text: "Surgery Management",
    icon: <LocalHospitalIcon />,
    path: "/admin/surgery-management",
  },
  {
    text: "Doctor's Management",
    icon: <MedicalInformationIcon />,
    path: "/admin/doctor-management",
  },
  {
    text: "Laboratory Management",
    icon: <ScienceIcon />,
    path: "/admin/laboratory-management",
  },
  {
    text: "Inventory Management",
    icon: <InventoryIcon />,
    path: "/admin/inventory-management",
  },
  {
    text: "Reporting Analytics",
    icon: <AnalyticsIcon />,
    path: "/admin/report-analytics",
  },
  { text: "Communication", icon: <SmsIcon />, path: "/admin/communication" },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;
  const common = useSelector((state) => state.common);

  const handleNavigate = (item) => {
    navigate(item.path);
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: common.menu ? drawerWidth : 80,
        transition: "width 0.3s ease",
        cursor: "pointer",
        boxShadow: 2,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: common.menu ? drawerWidth : 80,
          transition: "width 0.3s ease",
          boxSizing: "border-box",
          backgroundColor: "#fff",
          borderRight: "1px solid #e0e0e0",
        },
      }}
    >
      <Toolbar
        disableGutters
        sx={{
          justifyContent: "center",
          px: 0,
          py: 1,
          minHeight: "50px !important",
        }}
      >
        <img
          src={common.menu ? dvmVision : dvmVisionIcon}
          alt="dvmVision"
          style={{
            width: common.menu ? "210px" : "40px",
            height: common.menu ? "70px" : "40px",
            objectFit: "cover",
            display: "block",
            transition: "all 0.3s ease",
            position: "relative",
            top: common.menu ? "20px" : "0",
            right: common.menu ? "30px" : "0",
          }}
        />
      </Toolbar>

      <Box sx={{ overflow: "auto" }}>
        <List>
          {menuItems.map((item) => {
            const isActive =
              item.path === "/admin"
                ? currentPath === item.path // exact match for dashboard
                : currentPath.startsWith(item.path); // partial match for others

            return (
              <ListItem
                button
                key={item.text}
                onClick={() => handleNavigate(item)}
                sx={{
                  py: 1.5,
                  px: 3,
                  borderBottom: "1px solid #f0f0f0",
                  backgroundColor: isActive ? "#533051" : "#fff",
                  color: isActive ? "#fff" : "#333",
                  "&:hover": {
                    backgroundColor: isActive ? "#533051" : "#f5f5f5",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    color: isActive ? "#fff" : "#5b3d91",
                    minWidth: 36,
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                {common.menu && (
                  <ListItemText
                    primary={item.text}
                    primaryTypographyProps={{
                      fontSize: 16,
                      fontWeight: isActive ? 600 : 500,
                    }}
                  />
                )}
              </ListItem>
            );
          })}
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
