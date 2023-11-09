import React, { useCallback, useState } from "react";
import { Box, ButtonBase, IconButton, Menu, MenuItem } from "@mui/material";
import { Notifications, MiscellaneousServices } from "@mui/icons-material";
import LogoutIcon from '@mui/icons-material/Logout';
import KeyIcon from '@mui/icons-material/Key';
import BasicDialog from "../components/BasicDialog";
import ChangePassword from "../components/Dashboard/ChangePassword"
import Logo from "./Logo";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../store/reducers/auth";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // const location = useLocation();

  const [anchorEl, setAnchorEl] = React.useState(null);

  const [openChangePassword, setopenChangePassword] = useState(false)

  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = useCallback(() => {
    localStorage.clear();
    dispatch(logout());
    navigate(0);
  }, [dispatch, navigate]);

  /****************change password ***********/
  const handleChangePassword = () => {
    setopenChangePassword(true);

  }

  const changepasswordClose = () => {
    setopenChangePassword(false);
  }

  return (
    <Box sx={{ background: "#010006", color: "white", p: "1.5rem", mb: 1 }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Logo />
          <Box sx={{ fontWeight: "bold", fontSize: "1.5rem" }}>AXP Connect</Box>
        </Box>

        <Box>
          <Notifications sx={{ width: 30, height: 30, cursor: "pointer" }} />
          <MiscellaneousServices
            onClick={handleClick}
            sx={{ width: 30, height: 30, ml: 2, cursor: "pointer" }}
          />
          <Menu
            id="basic-menu"
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            MenuListProps={{
              "aria-labelledby": "basic-button",
            }}
          >

            <Box sx={{ display: "flex"}} onClick={handleChangePassword}>
              <MenuItem><KeyIcon sx={{ color: "#FFC857" }} /></MenuItem>
              <MenuItem >Change Password</MenuItem>
            </Box>
            <BasicDialog open={openChangePassword} handleClose={changepasswordClose} >
              <ChangePassword handleClose={changepasswordClose} />
            </BasicDialog>
            <Box sx={{ display: "flex" }} onClick={handleLogout}>
              <MenuItem><LogoutIcon sx={{ color: "#FFC857" }} /></MenuItem>
              <MenuItem  >Logout</MenuItem>
            </Box>
          </Menu>
        </Box>
      </Box>
    </Box>
  );
};

export default Header;
