import { Box } from "@mui/material";
import React, { useCallback, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Header from "../components/Header";
import { useDispatch, useSelector } from "react-redux";
import { getLeads } from "../store/reducers/lead";
import { getUsers } from "../store/reducers/user";

const MainLayout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);
  const { leads } = useSelector((state) => state.leads);
  const { users } = useSelector((state) => state.users);

  useEffect(() => {
    if (!auth) {
      navigate("/auth/login");
    }
  }, [auth, navigate]);

  const getData = useCallback(() => {
    if (leads.length === 0) {
      dispatch(getLeads());
    }
    if (users.length === 0) {
      dispatch(getUsers());
    }
  }, [dispatch]);

  useEffect(() => {
    getData();
  }, [getData]);

  return (
    <Box>
      <Header />
      <Navbar />
      <Box sx={{ px: "1.5rem", mb: 1 }}>
        <Outlet />
      </Box>
    </Box>
  );
};

export default MainLayout;
