import React from "react";
import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import UserLable from "../../../components/HrManagements/Dashboard/UserLabel";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import AllShift from "../../../components/HrManagements/AllShift";
import { useUserPermission } from "../../../hooks/user";
import { useSelector } from "react-redux";
import { checkPermission } from "../../../utils/commonMethods";

const Shift = () => {
  const { auth } = useSelector((state) => state.auth);
  const perm = useUserPermission(auth?._id);

  const navigate = useNavigate();
  const handleScheduleInterview = () => {
    navigate("/HrManagement/addShift");
  };
  const handleAssignInterview = () => {
    navigate("/HrManagement/assignShift");
  };
  return (
    <Box sx={{ width: "100%" }}>
      <Box
        sx={{
          display: "flex",
          "@media(max-width: 600px)": {
            justifyContent: "center",
          },
        }}
      >
        <Typography
          sx={{
            color: "#222B45",
            fontSize: "1.5rem",
            fontWeight: 600,
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <UserLable />
        </Typography>
      </Box>
      <CustomBox style={{ border: "0.5px solid #cfcecb", marginTop: "2rem" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography
            sx={{ color: "#463812", fontSize: "18px", fontWeight: "700" }}
          >
            Shift
          </Typography>
          <Box sx={{ display: "flex", gap: 2 }}>
            {checkPermission(perm, "Shift", "add", auth?.role) && (
              <CustomBottom onClick={handleScheduleInterview}>
                Add Shift
              </CustomBottom>
            )}
            {checkPermission(perm, "Shift", "assignShift", auth?.role) && (
              <CustomBottom onClick={handleAssignInterview}>
                Assign Shift
              </CustomBottom>
            )}
          </Box>
        </Box>
      </CustomBox>
      <AllShift title={"Shift Details"} />
    </Box>
  );
};
export default Shift;
