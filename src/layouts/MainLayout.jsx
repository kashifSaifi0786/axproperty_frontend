import { Box } from "@mui/material";
import React, { useCallback, useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Header from "../components/Header";
import { useDispatch, useSelector } from "react-redux";
import { getLeads } from "../store/reducers/lead";
import { getUsers } from "../store/reducers/user";
import { getTeams } from "../store/reducers/team";
import { getMeetings } from "../store/reducers/meeting";
import { getBookigs } from "../store/reducers/booking";
import { io } from "socket.io-client";
import { API_AXIOS } from "../http/interceptor";
import Apis from "../utils/apis";
import { setNotifications } from "../store/reducers/auth";
// import { socket } from "../socket";

const MainLayout = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);
  const { leads } = useSelector((state) => state.leads);
  const { users } = useSelector((state) => state.users);
  const { teams } = useSelector((state) => state.teams);
  const { meetings } = useSelector((state) => state.meetings);
  const { bookings } = useSelector((state) => state.bookings);

  const getData = useCallback(() => {
    if (leads.length === 0) {
      dispatch(getLeads());
    }
    if (users.length === 0) {
      dispatch(getUsers());
    }
    if (teams.length === 0) {
      dispatch(getTeams());
    }
    if (meetings.length === 0) {
      dispatch(getMeetings());
    }
    if (bookings.length === 0) {
      dispatch(getBookigs());
    }
  }, [dispatch]);

  const getNotifications = useCallback(async () => {
    try {
      const { data } = await API_AXIOS.get(
        `${Apis.getNotificationById}/${auth?._id}`
      );
      dispatch(setNotifications(data));
    } catch (err) {
      console.log(err.response.data);
    }
  }, [auth, dispatch]);

  // useEffect(() => {
  //   const socket = io("http://localhost:5000", { reconnection: true });
  //   socket.connect();

  //   socket.on("Add Lead", (data) => {
  //     console.log("Add Lead");
  //     if (data && data.includes(auth && auth._id)) {
  //       return;
  //     }
  //     dispatch(getLeads());
  //     getNotifications();
  //   });
  //   socket.on("Assign Lead", (data) => {
  //     console.log("Assign Lead");
  //     if (data && data.includes(auth && auth._id)) {
  //       return;
  //     }
  //     dispatch(getLeads());
  //     getNotifications();
  //   });
  //   socket.on("Update Lead", (data) => {
  //     if (data && data.includes(auth && auth._id)) {
  //       return;
  //     }
  //     dispatch(getLeads());
  //     getNotifications();
  //     console.log("Update Lead");
  //   });
  //   socket.on("Delete Lead", (data) => {
  //     if (data && data.includes(auth && auth._id)) {
  //       return;
  //     }
  //     dispatch(getLeads());
  //     console.log("Delete Lead");
  //   });
  //   socket.on("Add Meeting", (data) => {
  //     if (data && data.includes(auth && auth._id)) {
  //       return;
  //     }
  //     dispatch(getMeetings());
  //     getNotifications();
  //     console.log("Add Meeting");
  //   });
  //   socket.on("Update Meeting", (data) => {
  //     if (data && data.includes(auth && auth._id)) {
  //       return;
  //     }
  //     dispatch(getMeetings());
  //     getNotifications();
  //     console.log("Update Meeting");
  //   });
  //   socket.on("Delete Meeting", (data) => {
  //     if (data && data.includes(auth && auth._id)) {
  //       return;
  //     }
  //     dispatch(getMeetings());
  //     console.log("Delete Meeting");
  //   });
  //   socket.on("Add Booking", (data) => {
  //     if (data && data.includes(auth && auth._id)) {
  //       return;
  //     }
  //     dispatch(getBookigs());
  //     getNotifications();
  //     console.log("Add Booking");
  //   });
  //   socket.on("Update Booking", (data) => {
  //     if (data && data.includes(auth && auth._id)) {
  //       return;
  //     }
  //     dispatch(getBookigs());
  //     getNotifications();
  //     console.log("Update Booking");
  //   });
  //   socket.on("Delete Booking", (data) => {
  //     if (data && data.includes(auth && auth._id)) {
  //       return;
  //     }
  //     dispatch(getBookigs());
  //     console.log("Delete Booking");
  //   });
  //   socket.on("Approve Booking", (data) => {
  //     if (data && data.includes(auth && auth._id)) {
  //       return;
  //     }
  //     dispatch(getBookigs());
  //     getNotifications();
  //     console.log("Approve Booking");
  //   });
  //   socket.on("Reject Booking", (data) => {
  //     if (data && data.includes(auth && auth._id)) {
  //       return;
  //     }
  //     dispatch(getBookigs());
  //     getNotifications();
  //     console.log("Reject Booking");
  //   });

  //   return () => {
  //     if (socket.connected) {
  //       console.log("disconnect");
  //       socket.disconnect();
  //     }
  //   };
  // }, []);

  useEffect(() => {
    if (!auth) {
      navigate("/auth/login");
      return;
    } else if (pathname === "/") {
      navigate("/dashboard");
    }
    getData();

    //remove pathname from dependencies due to extra api calls
  }, [auth, navigate, getData]);

  if (!auth) {
    navigate("/auth/login");
    return null;
  }

  return (
    <Box>
      <Header />
      <Navbar />
      <Box sx={{ px: "1.5rem", pb: 4 }}>
        <Outlet />
      </Box>
    </Box>
  );
};

export default MainLayout;
