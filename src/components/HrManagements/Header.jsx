import React, { useState,useCallback } from "react";
import {
  Box,
  Typography,
  TextField,
  Menu,
  MenuItem,
  Divider,
  Badge,
} from "@mui/material";
import { InputAdornment } from "@mui/material";
import { IconButton } from "@mui/material";
import { useDispatch } from "react-redux";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsIcon from "@mui/icons-material/Notifications";
import PersonIcon from "@mui/icons-material/Person";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { logout } from "../../store/reducers/auth";
import LogoutIcon from "@mui/icons-material/Logout";
import CustomMenu from "./CustomMenu";


export const Header = () => {
  const location = useLocation();
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate()
  let path = location.pathname.split("/");
  let header = path.at(-1);
  const CapitalHeader = header.charAt(0).toUpperCase() + header.slice(1);

  const notificationData = [
    {
      type: "D",
      messagetype: "Leave Request",
      massage: "Lorem Ipsum is simply dummy text of the printing",
      time: "02.0 AM",
    },
    {
      type: "A",
      messagetype: "Leave Request",
      massage: "Lorem Ipsum is simply dummy text of the printing",
      time: "06.0 PM",
    },
    {
      type: "D",
      messagetype: "Leave Request",
      massage: "Lorem Ipsum is simply dummy text of the printing",
      time: "02 AM",
    },
  ];

  const handleLogout = useCallback(() => {
    localStorage.clear();
    dispatch(logout());
    navigate("/");
  }, [dispatch, navigate]);

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexGrow: 1,
      }}
    >
      {id ? (
        <Typography sx={{ color: "#fff" }}>.</Typography>
      ) : (
        <Typography
          sx={{
            color: "#222B45",
            fontSize: "20px",
            fontWeight: "800",
            "@media(max-width: 600px)": {
              display: "none",
            },
          }}
        >
          {CapitalHeader}
        </Typography>
      )}
      <Box
        sx={{
          display: "flex",
          gap: "10px",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box>
          <TextField
            placeholder="Search..."
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <IconButton size="small">
                    <SearchIcon sx={{ fontSize: "1.2rem" }} />
                  </IconButton>
                </InputAdornment>
              ),
              style: {
                borderRadius: "0.5rem",
                backgroundColor: "#F9F9F9",
                borderBottom: "none !important",
              },
              inputProps: {
                style: {
                  height: "1.5rem",
                  padding: "4px",
                },
              },
            }}
            sx={{
              width: "100%",
              "@media(max-width: 600px)": {
                width: "100%",
              },
            }}
          />
        </Box>

        <CustomMenu
         style={{marginTop: "8px"}}
          buttonLabel={
            // <Badge color="error" variant="dot">
            //   <NotificationsIcon sx={{ color: "#231F20" }} />
            // </Badge>
            <Box sx={{ position: "relative" }}>
              <NotificationsIcon sx={{ color: "#231F20" }} />
              <Badge
                color="error"
                variant="dot"
                sx={{
                  position: "absolute",
                  top: 4,
                  right: 6,
                  width: 8,
                  height: 8,
                }}
              />
            </Box>
          }
        >
          <Box
            sx={{
              padding: "0rem 1.5rem",
              width: "600px",
              textAlign: "center",
              justifyContent: "right",
              "@media(max-width: 600px)": {
                width: "fit-content",
              },
            }}
          >
            <Typography
              sx={{ color: "#463812", fontSize: "25px", fontWeight: "700" }}
            >
              Notification
            </Typography>
            <Divider sx={{ marginTop: "1rem" }}>Today</Divider>
            {notificationData.map((data, index) => {
              return (
                <Box
                  key={index}
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    border: "1px solid #A0A0A0",
                    borderRadius: "10px",
                    padding: 1,
                    marginTop: "1rem",
                    marginBottom: "1.5rem",
                  }}
                >
                  <Box sx={{ display: "flex", gap: 2 }}>
                    <Box
                      sx={{
                        backgroundColor: "#F9837C",
                        padding: "20px 20px",
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Typography sx={{ color: "#fff", textAlign: "center" }}>
                        {data?.type}
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        textAlign: "left",
                      }}
                    >
                      <Typography
                        sx={{
                          color: "#463812",
                          fontSize: "14px",
                          fontWeight: "700",
                        }}
                      >
                        {data?.messagetype}
                      </Typography>
                      <Typography
                        sx={{
                          color: "#898989",
                          fontSize: "13px",
                          fontWeight: "400",
                        }}
                      >
                        {data?.massage}
                      </Typography>
                    </Box>
                  </Box>
                  <Typography
                    sx={{
                      color: "#898989",
                      fontSize: "10px",
                      fontWeight: "400",
                    }}
                  >
                    {data?.time}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </CustomMenu>
        <CustomMenu buttonLabel={<PersonIcon sx={{ color: "#231F20" }} />}>
          <Box
            sx={{
              padding: "0.2rem 1rem",
              display: "flex",
              flexDirection: "column",
              gap: 1,
            }}
          >
            {/* <Box
              sx={{
                display: "flex",
                gap: 2,
                alignItems: "center",
                cursor: "pointer",
              }}
            >
              <PersonIcon sx={{ color: "#8F9BB3" }} />
              <Typography
                sx={{ color: "#463812", fontSize: "14px", fontWeight: "400" }}
              >
                View Profile
              </Typography>
            </Box> */}
            <Box
              sx={{
                display: "flex",
                gap: 2,
                alignItems: "center",
                cursor: "pointer",
              }}
              onClick={handleLogout}
            >
              <LogoutIcon sx={{ color: "#8F9BB3" }} />
              <Typography
                sx={{ color: "#463812", fontSize: "14px", fontWeight: "400" }}
              >
                Logout
              </Typography>
            </Box>
          </Box>
        </CustomMenu>
      </Box>
    </Box>
  );
};
