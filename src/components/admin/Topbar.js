// Topbar.js
import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  Tooltip,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import MenuIcon from "@mui/icons-material/Menu";
import { useDispatch, useSelector } from "react-redux";
import { setMenu } from "../../store/features/commonSlice";
import { Link, useNavigate } from "react-router-dom";

const Topbar = () => {
  const navigate = useNavigate();
  const common = useSelector((state) => state.common);
  const dispatch = useDispatch();
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleMenuCollapse = () => {
    dispatch(setMenu(!common.menu));
  };
  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");

    localStorage.removeItem("role");
    navigate("/");
  };
  return (
    <AppBar
      position="fixed"
      sx={{
        width: `calc(100% - ${common.menu ? "280px" : "80px"} )`,
        ml: common.menu ? "280px" : "80px",
        backgroundColor: "#fff",
        color: "#000",
        boxShadow: "none",
        borderBottom: "1px solid #ddd",
      }}
    >
      <Toolbar>
        <IconButton
          onClick={() => handleMenuCollapse()}
          size="large"
          edge="start"
          color="inherit"
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>
        {/* <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Pet Bill Management
        </Typography> */}
        <IconButton color="inherit">
          <NotificationsIcon />
        </IconButton>
        <Box sx={{ ml: 2 }}>
          <Tooltip title="Account settings">
            <IconButton onClick={handleMenu} sx={{ p: 0 }}>
              <Avatar alt="Admin" />
            </IconButton>
          </Tooltip>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
            onClick={handleClose}
            PaperProps={{
              elevation: 0,
              sx: {
                overflow: "visible",
                mt: 1.5,
                "&:before": {
                  content: '""',
                  display: "block",
                  position: "absolute",
                  boxShadow: 3,
                  top: 0,
                  right: 14,
                  width: 10,
                  height: 10,
                  bgcolor: "background.paper",
                  transform: "translateY(-50%) rotate(45deg)",
                  zIndex: 0,
                },
              },
            }}
          >
            <Link
              to="/admin/admin-profile"
              className="text-decoration-none text-dark"
            >
              <MenuItem>Profile</MenuItem>
            </Link>
            <Link
              to="/admin/admin-setting"
              className="text-decoration-none text-dark"
            >
              <MenuItem>Setting</MenuItem>
            </Link>
            <MenuItem sx={{ color: "red" }} onClick={() => handleLogout()}>
              Logout
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;