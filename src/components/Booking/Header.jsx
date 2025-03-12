import React from "react";
import { Box, Button } from "@mui/material";
import { Link } from "react-router-dom";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import CloseAdvance from "../CloseAdvance";
import BookingDrop from "./BookingDrop";

const Header = ({ bookingType, setBookingType }) => {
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

        <Link to={"/bookings/addBooking"}>
          <Button variant="contained" color="custom">
            Add Booking
          </Button>
        </Link>
      </Box>
    </Box>
  );
};

export default Header;
