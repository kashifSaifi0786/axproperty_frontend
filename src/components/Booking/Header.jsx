import React from "react";
import { Box, Button } from "@mui/material";
import { Link } from "react-router-dom";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import CloseAdvance from "../CloseAdvance";
import BookingDrop from "./BookingDrop";
import { checkPermission } from "../../utils/commonMethods";
import { useSelector } from "react-redux";
import { useUserPermission } from "../../hooks/user";

const Header = ({ bookingType, setBookingType }) => {
  const { auth } = useSelector((state) => state.auth);
  const perm = useUserPermission(auth?._id);

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        mb: 2,
      }}
    >
      <Box sx={{ fontWeight: 900, fontSize: { xs: "1.5rem", md: "2rem" } }}>
        Bookings
        <Breadcrumbs />
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <BookingDrop value={bookingType} setValue={setBookingType} />
        <CloseAdvance />

        {checkPermission(perm, "Bookings", "add", auth?.role) && (
          <Link to={"/bookings/addBooking"}>
            <Button variant="contained" color="custom">
              Add Booking
            </Button>
          </Link>
        )}
      </Box>
    </Box>
  );
};

export default Header;
