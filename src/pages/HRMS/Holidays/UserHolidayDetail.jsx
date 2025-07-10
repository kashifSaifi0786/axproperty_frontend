import React, { useEffect, useState } from "react";
import { Box, CircularProgress, Grid, Typography, Chip } from "@mui/material";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { useParams } from "react-router-dom";
import { BackBox } from "../../../components/HrManagements/BackBox";
import LeaveItem from "../../../components/HrManagements/Leaves/LeaveDetails/LeaveItem";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";

const UserHolidayDetail = () => {
  const { id } = useParams();
  const [holidayDetails, setHolidayDetails] = useState({});
  const [loading, setLoading] = useState(false);

  const handleBack = () => {
    window.history.back();
  };

  const getData = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.get(`${Apis.getUsersHoliday}/${id}`);
      setHolidayDetails(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, [id]);

  const excludedHolidays = holidayDetails?.user?.excludedHolidays || [];
  const excludedHolidaysFromDepartments =
    holidayDetails?.department?.excludedHolidays || [];

  const customHolidays = holidayDetails?.user?.customHolidays || [];
  const customHolidaysFromDepartments =
    holidayDetails?.department?.customHolidays || [];

  console.log({
    excludedHolidays,
    excludedHolidaysFromDepartments,
    customHolidays,
    customHolidaysFromDepartments,
  });

  return (
    <Box sx={{ width: "100%", marginTop: "1rem" }}>
      <BackBox onClick={handleBack} />

      <CustomBox style={{ border: "1px solid #463812" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "3rem",
            marginBottom: "2rem",
          }}
        >
          <CommonHeader title="Details" />
        </Box>

        {loading ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "200px",
            }}
          >
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Grid container rowSpacing={2} columnSpacing={4} mt={1}>
              <LeaveItem
                lable={"User Name"}
                value={holidayDetails?.name || ""}
              />
              <LeaveItem
                lable={"User Role"}
                value={holidayDetails?.role || ""}
              />
              <LeaveItem
                lable={"Employee Code"}
                value={holidayDetails?.empCode || ""}
              />
              <LeaveItem
                lable={"Email ID"}
                value={holidayDetails?.email || ""}
              />
            </Grid>

            <Box mt={4}>
              <Typography
                variant="h7"
                sx={{ fontWeight: 600, color: "#000", mb: 2 }}
              >
                Excluded Holidays
              </Typography>
              {excludedHolidays.length === 0 ? (
                <Typography sx={{ color: "gray" }}>
                  No holidays excluded.
                </Typography>
              ) : (
                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                  {excludedHolidays.map((holiday) => (
                    <Chip
                      key={holiday._id}
                      label={holiday.name}
                      sx={{
                        backgroundColor: "#f0f0f0",
                        fontWeight: 500,
                        fontSize: 14,
                      }}
                    />
                  ))}
                </Box>
              )}
            </Box>
            <Box mt={4}>
              <Typography
                variant="h7"
                sx={{ fontWeight: 600, color: "#000", mb: 2 }}
              >
                Custom Holidays
              </Typography>
              {customHolidays.length === 0 ? (
                <Typography sx={{ color: "gray" }}>
                  No custom holidays added.
                </Typography>
              ) : (
                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                  {customHolidays.map((h) => (
                    <Chip
                      key={h?.holiday?._id}
                      label={h?.holiday?.name}
                      sx={{
                        backgroundColor: "#f0f0f0",
                        fontWeight: 500,
                        fontSize: 14,
                      }}
                    />
                  ))}
                </Box>
              )}
            </Box>
            <Box mt={4}>
              <Typography
                variant="h7"
                sx={{ fontWeight: 600, color: "#000", mb: 2 }}
              >
                Excluded Holidays Inherited From Department
              </Typography>
              {excludedHolidaysFromDepartments.length === 0 ? (
                <Typography sx={{ color: "gray" }}>
                  No holidays excluded.
                </Typography>
              ) : (
                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                  {excludedHolidaysFromDepartments.map((h) => (
                    <Chip
                      key={h?._id}
                      label={h?.name}
                      sx={{
                        backgroundColor: "#f0f0f0",
                        fontWeight: 500,
                        fontSize: 14,
                      }}
                    />
                  ))}
                </Box>
              )}
            </Box>
            <Box mt={4}>
              <Typography
                variant="h7"
                sx={{ fontWeight: 600, color: "#000", mb: 2 }}
              >
                Custom Holidays Inherited From Department
              </Typography>
              {customHolidaysFromDepartments.length === 0 ? (
                <Typography sx={{ color: "gray" }}>
                  No Custom holidays added.
                </Typography>
              ) : (
                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                  {customHolidaysFromDepartments.map((h) => (
                    <Chip
                      key={h?.holiday?._id}
                      label={h?.holiday?.name}
                      sx={{
                        backgroundColor: "#f0f0f0",
                        fontWeight: 500,
                        fontSize: 14,
                      }}
                    />
                  ))}
                </Box>
              )}
            </Box>
          </>
        )}
      </CustomBox>
    </Box>
  );
};

export default UserHolidayDetail;
