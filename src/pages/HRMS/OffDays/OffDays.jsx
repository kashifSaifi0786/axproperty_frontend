import React from "react";
import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import UserLable from "../../../components/HrManagements/Dashboard/UserLabel";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import AllOffDays from "../../../components/HrManagements/AllOffDays";
import { checkPermission } from "../../../utils/commonMethods";
import { useSelector } from "react-redux";
import { useUserPermission } from "../../../hooks/user";

const OffDays = () => {
  const navigate = useNavigate();
  const { auth } = useSelector((state) => state.auth);
  const perm = useUserPermission(auth?._id);

  const handleScheduleInterview = () => {
    navigate("/HrManagement/addOffDays");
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
            Off Days
          </Typography>

          {checkPermission(perm, "OffDays", "set", auth?.role) && (
            <CustomBottom
              //   style={{ width: "18%" }}
              onClick={handleScheduleInterview}
            >
              Set Off Days
            </CustomBottom>
          )}
        </Box>
      </CustomBox>
      <AllOffDays title={"Off Days"} />
    </Box>
  );
};
export default OffDays;
