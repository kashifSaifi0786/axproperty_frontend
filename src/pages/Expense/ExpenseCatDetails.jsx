import { Box, Button, Grid, Typography } from "@mui/material";
import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { formatDate, formatTime } from "../../utils/commonMethods";
import { Map, WhatsApp } from "@mui/icons-material";
import { meetingStatus, userTypes } from "../../utils/menuItems";
import BasicDialog from "../../components/BasicDialog";
import Reschedule from "../../components/Meeting/Reschedule";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import Conduct from "../../components/Meeting/Conduct";
import dayjs from "dayjs";
import OtpVerify from "../../components/Meeting/OtpVerify";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { useGetProjectDetailsByIdQuery } from "../../store/services/projectDetails";
import { useGetExpenseCatDetailsByIdQuery } from "../../store/services/expenseCatDetails";

const ExpenseCatDetails = () => {
  const { id } = useParams();
  console.log("DetailPage", id);
  const [openConduct, setOpenConduct] = useState(false);
  const [followUpId, setFollowUpId] = useState("");
  const [token, setToken] = useState("");
  const todayDate = dayjs(Date.now()).format("DD/MM/YYYY");
  const [openreschedule, setRescheduleopen] = useState(false);
  const [openOtpVerify, setOpenOtpVerify] = useState(false);
  // const { meetings } = useSelector((state) => state.meetings);
  const { users } = useSelector((state) => state.users);
  const { auth } = useSelector((state) => state.auth);
  const { data: expenseCat, refetch } = useGetExpenseCatDetailsByIdQuery(id);

  console.log("projectDetails", expenseCat);
  // const meeting = {};
  // console.log("data", data);

  useEffect(() => {
    if (id) {
      refetch();
    }
  }, [id, refetch]);
  return (
    <Box>
      <Box sx={{ bgcolor: "#FCFAFA", p: { xs: "1rem", md: "1.8rem" } }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2,
          }}
        >
          <Box
            sx={{
              fontWeight: 900,
              fontSize: { xs: "1.5rem", md: "2.1rem" },
            }}
          >
            Expense
            <Breadcrumbs />
          </Box>
        </Box>

        <Grid container spacing={{ xs: 2, md: 4 }}>
          <Grid item xs={12} sx={{ fontWeight: 600, fontSize: "1.3rem" }}>
            Expense Category Details
          </Grid>

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Category Name
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            : <Box>{expenseCat?.data?.CategoryName}</Box>
          </Grid>

          {/* <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Creation Date
          </Grid> */}
          {/* <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            : <Box>{formatDate(expenseCat?.data?.createdAt)}</Box>
          </Grid> */}

          <Grid
            item
            xs={4}
            md={2}
            sx={{
              fontWeight: "600",
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Sub Categories
          </Grid>
          <Grid
            item
            xs={8}
            md={10}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              "@media(max-width: 600px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            :{" "}
            <Box>
              {expenseCat?.data?.subCategory
                .map((item) => item?.subCategoryName)
                .join(", ")}
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default ExpenseCatDetails;
