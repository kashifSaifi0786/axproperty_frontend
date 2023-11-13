import React, { useCallback, useState } from "react";
import { Box, ButtonBase, IconButton, Menu, MenuItem, Button, Typography } from "@mui/material";
import { Notifications, MiscellaneousServices } from "@mui/icons-material";
import LogoutIcon from '@mui/icons-material/Logout';
import KeyIcon from '@mui/icons-material/Key';
import BasicDialog from "../components/BasicDialog";
import ChangePassword from "../components/Dashboard/ChangePassword"
import Logo from "./Logo";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { useNavigate, useLocation } from "react-router-dom";
import { logout } from "../store/reducers/auth";
import { navItems } from "../utils/menuItems";
import { useSelector } from "react-redux";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { auth } = useSelector((state) => state.auth);
  const { pathname } = useLocation();
  const [showNavItems, setShowNavItems] = useState(false);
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
            <Box
              sx={{
                ml: "auto",
                alignItems: "center",
                gap: "1rem",
                padding: "2rem 12px",
                display: "none",
                '@media (max-width: 600px)': {
                  display: "block"

                },
              }}
            >
              {navItems
                .filter((item) => {
                  if (
                    auth?.role === "agent" &&
                    (item.title === "Users" || item.title === "Teams")
                  ) {
                    return;
                  } else if (
                    (auth?.role === "sup_admin" ||
                      auth?.role === "sub_admin" ||
                      auth?.role === "sr_manager") &&
                    item.title === "Teams"
                  ) {
                    return;
                  } else if (
                    (auth?.role === "manager" || auth?.role === "team_lead") &&
                    item.title === "Users"
                  ) {
                    return;
                  } else {
                    return item;
                  }
                })
                .map((item) =>
                  pathname.includes(item.url) ? (
                    <Link to={item.url} key={item.url}>
                      <Button
                        variant="contained"
                        color="custom"
                        startIcon={item.icon}
                        sx={{ fontWeight: "bold", textTransform: "unset" }}
                      >
                        {item.title}
                      </Button>
                    </Link>
                  ) : (
                    <Link to={item.url} key={item.url}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          fontWeight: "bold",
                          gap: 1,
                          p: 1,
                          borderRadius: 2,
                        }}
                      >
                        {item.icon}
                        <Box>{item.title}</Box>
                      </Box>
                    </Link>
                  )
                )}
            </Box>
            <Box sx={{ display: "flex", gap: 1, color: "black", padding: "0rem 22px", marginTop: "-32px" }} onClick={handleChangePassword}>
              <Typography><KeyIcon  /></Typography>
              <Typography  sx={{fontWeight: "700"}}>Change Password</Typography>
            </Box>
            <BasicDialog open={openChangePassword} handleClose={changepasswordClose} >
              <ChangePassword handleClose={changepasswordClose} />
            </BasicDialog>
            <Box sx={{ display: "flex",gap: 1, color: "black", padding: "0rem 22px" }} onClick={handleLogout}>
              <Typography><LogoutIcon  /></Typography>
              <Typography   sx={{fontWeight: "700"}}>Logout</Typography>
            </Box>
          </Menu>
        </Box>
      </Box>
    </Box>
  );
};

export default Header;
