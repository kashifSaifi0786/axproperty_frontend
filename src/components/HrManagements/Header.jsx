import React from "react";
import { Box, Typography, TextField } from "@mui/material";
import { InputAdornment } from "@mui/material";
import { IconButton } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsIcon from "@mui/icons-material/Notifications";
import PersonIcon from "@mui/icons-material/Person";
import { useLocation } from "react-router-dom";

export const Header = () => {
  const location = useLocation();
  let arrayPath = location.pathname.split("/");
  let header = arrayPath.at(-1);
  const CapitalHeader = header.charAt(0).toUpperCase() + header.slice(1);

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexGrow: 1,
      }}
    >
      <Typography
        sx={{
          color: "#222B45",
          fontSize: "20px",
          fontWeight: "800",
        }}
      >
        {CapitalHeader}
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          gap: 2,
          justifyContent: "right",
          alignItems: "center",
        }}
      >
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
              width: "70%",
            },
          }}
        />
        <NotificationsIcon sx={{ color: "#231F20" }} />
        <PersonIcon sx={{ color: "#231F20" }} />
      </Box>
    </Box>
  );
};
