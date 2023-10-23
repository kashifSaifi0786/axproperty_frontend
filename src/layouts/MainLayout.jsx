import { Box } from "@mui/material";
import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Header from "../components/Header";

const MainLayout = () => {
  return (
    <Box>
      <Header />
      <Navbar />
      <Outlet />
    </Box>
  );
};

export default MainLayout;
