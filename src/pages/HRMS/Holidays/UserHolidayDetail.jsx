import React, { useCallback, useEffect, useState } from "react";
import { Box, Button, Grid, TextField, Typography } from "@mui/material";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { CommonHeader } from "../../../components/HrManagements/CommonHeader";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { BackBox } from "../../../components/HrManagements/BackBox";
import LeaveItem from "../../../components/HrManagements/Leaves/LeaveDetails/LeaveItem";
import DetailsHeader from "../../../components/HrManagements/DetailsHeader";

import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { formatDate, formatTime } from "../../../utils/commonMethods";

const UserHolidayDetail = () => {
  const { id } = useParams();
  const [holidayDetails, setHolidayDetails] = useState({});

  const handleBack = () => {
    window.history.back();
  };

  const getData = async () => {
    try {
      const { data } = await API_AXIOS.get(`${Apis.getHolidays}/${id}`);
      setHolidayDetails(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  useEffect(() => {
    getData();
  }, [id]);

  return (
    <>
      <Box sx={{ width: "100%", marginTop: "1rem" }}>
        {/* {Back Botton} */}
        <BackBox onClick={handleBack} />
        <Box>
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
              <CommonHeader title={"Details"} />
            </Box>

            <Grid container rowSpacing={2} columnSpacing={4} mt={1}>
              <LeaveItem
                lable={"Name"}
                value={holidayDetails?.data?.name || ""}
              />
              <LeaveItem
                lable={"Start Date"}
                value={`${formatDate(holidayDetails?.data?.startDate)}`}
              />
              <LeaveItem
                lable={"End Date"}
                value={`${formatDate(holidayDetails?.data?.endDate)} `}
              />
            </Grid>
          </CustomBox>
        </Box>
      </Box>
    </>
  );
};

export default UserHolidayDetail;
