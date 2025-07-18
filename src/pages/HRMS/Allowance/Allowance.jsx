import React from "react";
import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import UserLable from "../../../components/HrManagements/Dashboard/UserLabel";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import AllAllowance from "../../../components/HrManagements/AllAllowance";
import { useSelector } from "react-redux";
import { useUserPermission } from "../../../hooks/user";
import { checkPermission } from "../../../utils/commonMethods";

const Allowance = () => {
  const navigate = useNavigate();
  const { auth } = useSelector((state) => state.auth);
  const perm = useUserPermission(auth?._id);
  const handleScheduleInterview = () => {
    navigate("/HrManagement/addAllowance");
  };
  const handleAddAllowance = () => {
    navigate("/HrManagement/addGroup");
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
            Extra Allowance
          </Typography>
          <Box sx={{ display: "flex", gap: 2 }}>
            {checkPermission(perm, "Allowence", "add", auth?.role) && (
              <CustomBottom onClick={handleScheduleInterview}>
                Add Allowance
              </CustomBottom>
            )}

            {checkPermission(perm, "Allowence", "addGroup", auth?.role) && (
              <CustomBottom onClick={handleAddAllowance}>
                Add Group
              </CustomBottom>
            )}
          </Box>
        </Box>
      </CustomBox>
      <AllAllowance title={"Allowance Groups"} />
    </Box>
  );
};
export default Allowance;
