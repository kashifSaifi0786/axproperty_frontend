import React from "react";
import AuthImg from "../../assets/AuthBack2.svg";
import { Box } from "@mui/material";

const AuthBack = () => {
  return (
    <Box
      sx={{
        position: "absolute",
        top: 0,
        left: 0,
        height: "100vh",
        width: "100%",
        zIndex: -1,
        '@media(max-width: 600px)':{
          width: "137%"
        }
      }}
    >
      <img
        src={AuthImg}
        style={{ backgroundRepeat: "no-repeat", height: "100%", width: "100%" }}
        alt="background"
      />
    </Box>
  );
};

export default AuthBack;
