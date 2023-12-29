import React, { useState } from "react";
import { Box, Typography, Grid, Divider } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import BasicSelect from "./BasicSelect";
import { DatePicker } from "@mui/x-date-pickers";
import LoadButton from "./LoadButton";
import { useDispatch, useSelector } from "react-redux";
import { Formik } from "formik";
import {
  leadType,
  status,
  meeting,
  booking,
  selectCatagory,
} from "../utils/menuItems";
import Apis from "../utils/apis";
import dayjs from "dayjs";
import { getAdvanceSearch } from "../store/reducers/queryData";
import { useNavigate } from "react-router-dom";
import { setQuery } from "../store/reducers/query";

const selectOptions = {
  lead: leadType,
  meeting: meeting,
  booking: booking,
};

const AdvanceSearch = ({ handleClose, title }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { auth } = useSelector((state) => state.auth);
  const { users } = useSelector((state) => state.users);
  const { query, type } = useSelector((state) => state.query);
  const [catagory, setCatagory] = useState(type ? type : "lead");

  const [values, setValues] = useState({
    type: query?.type ? query?.type : "",
    status: query?.status ? query?.status : "",
    startDate: query?.startDate ? dayjs(query?.startDate) : dayjs(Date.now()),
    endDate: query?.startDate ? dayjs(query?.endDate) : dayjs(Date.now()),
    srManager: query?.srManager ? query?.srManager : "",
    manager: query?.manager ? query?.manager : "",
    teamLead: query?.teamLead ? query?.teamLead : "",
    agent: query?.agent ? query?.agent : "",
  });

  const handleCatagory = (e) => {
    const selectedCategory = e.target.value;
    setCatagory(selectedCategory);
    if (selectedCategory === "booking" || selectedCategory === "meeting") {
      setValues((prevValues) => ({
        ...prevValues,
        status: "",
        type: "",
      }));
    } else {
      setValues((prevValues) => ({
        ...prevValues,
        type: "",
        status: "",
      }));
    }
  };

  const filterUsers = (value) => {
    return users
      ?.filter((user) => (user.role === value ? true : false))
      .map((user) => ({ value: user._id, label: user.name }));
  };

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box>
          <Typography
            sx={{
              fontSize: { sm: "1rem", md: "1.5rem" },
              color: "#000000",
              fontWeight: 700,
            }}
          >
            {title}
          </Typography>
          <Divider
            sx={{
              backgroundColor: "#FFC857",
              width: "100%",
              margin: "0 auto",
            }}
          />
        </Box>
        <CloseIcon onClick={handleClose} sx={{ cursor: "pointer" }} />
      </Box>
      <Box sx={{ marginTop: 4 }}>
        <Grid container columnSpacing={4}>
          <Grid item xs={12} sm={6} md={4}>
            <Typography
              sx={{
                fontSize: 18,
                mb: 1,
                fontWeight: 500,
                color: "#000000",
              }}
            >
              Catagory
            </Typography>
            <BasicSelect
              name={"catagory"}
              value={catagory}
              size="small"
              handleChange={handleCatagory}
              items={selectCatagory}
            />
          </Grid>
        </Grid>
        <Formik
          initialValues={values}
          onSubmit={async (values) => {
            setLoading(true);
            try {
              let apiEndpoint;
              let routeType;
              switch (catagory) {
                case "lead":
                  apiEndpoint = Apis.filterLeads;
                  routeType = "leads";
                  break;
                case "meeting":
                  apiEndpoint = Apis.filterMeetings;
                  routeType = "meetings";
                  break;
                case "booking":
                  apiEndpoint = Apis.filterBookings;
                  routeType = "bookings";
                  break;
                default:
                  break;
              }
              const { type } = await dispatch(
                getAdvanceSearch({ apiEndpoint, values })
              );
              dispatch(setQuery({ values, type: catagory }));
              setLoading(false);
              if (type === `lead/filterLeads/fulfilled`) {
                navigate(`/${routeType}`);
                //popup Close
                handleClose();
              }
            } catch (err) {
              console.log("err", err);
            }
          }}
        >
          {({ values, handleChange, setFieldValue, handleSubmit }) => (
            <form onSubmit={handleSubmit}>
              <Grid container rowSpacing={3} columnSpacing={3} mt={0}>
                <Grid item xs={12} sm={6} md={4}>
                  <Typography
                    sx={{
                      fontSize: 18,
                      mb: 1,
                      fontWeight: 500,
                      color: "#000000",
                    }}
                  >
                    Start Date
                  </Typography>
                  <DatePicker
                    value={values.startDate}
                    onChange={(newValue) =>
                      setFieldValue("startDate", newValue)
                    }
                    sx={{ width: "100%" }}
                    placeholder="start"
                    format="DD/MM/YYYY"
                    slotProps={{
                      field: {
                        size: "small",
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <Typography
                    sx={{
                      fontSize: 18,
                      mb: 1,
                      fontWeight: 500,
                      color: "#000000",
                    }}
                  >
                    End Date
                  </Typography>
                  <DatePicker
                    value={values.endDate}
                    onChange={(newValue) => setFieldValue("endDate", newValue)}
                    sx={{ width: "100%" }}
                    placeholder="start"
                    format="DD/MM/YYYY"
                    slotProps={{
                      field: {
                        size: "small",
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <Typography
                    sx={{
                      fontSize: 18,
                      mb: 1,
                      fontWeight: 500,
                      color: "#000000",
                    }}
                  >
                    {catagory === "meeting" || catagory === "booking"
                      ? "Status"
                      : "Type"}
                  </Typography>
                  <BasicSelect
                    value={
                      catagory === "meeting" || catagory === "booking"
                        ? values.status
                        : values.type
                    }
                    name={
                      catagory === "meeting" || catagory === "booking"
                        ? "status"
                        : "type"
                    }
                    size="small"
                    handleChange={handleChange}
                    items={selectOptions[catagory] || []}
                  />
                </Grid>
                {catagory === "lead" && <Grid item xs={12} sm={6} md={4}>
                  <Typography
                    sx={{
                      fontSize: 18,
                      mb: 1,
                      fontWeight: 500,
                      color: "#000000",
                    }}
                  >
                    Status
                  </Typography>
                  <BasicSelect
                    value={values.status}
                    name={"status"}
                    size="small"
                    handleChange={handleChange}
                    items={status}
                  />
                </Grid>}
                {(auth?.role === "sup_admin" || auth?.role === "agents") && (
                  <Grid item xs={12} sm={6} md={4}>
                    <Typography
                      sx={{
                        fontSize: 18,
                        mb: 1,
                        fontWeight: 500,
                        color: "#000000",
                      }}
                    >
                      Sr Manager
                    </Typography>
                    <BasicSelect
                      value={values.srManager}
                      name={"srManager"}
                      size="small"
                      handleChange={handleChange}
                      items={filterUsers("sr_manager")}
                    />
                  </Grid>
                )}

                {(auth?.role === "sub_admin" ||
                  (auth?.role !== "manager" &&
                    auth?.role !== "agent" &&
                    auth?.role !== "team_lead")) && (
                  <Grid item xs={12} sm={6} md={4}>
                    <Typography
                      sx={{
                        fontSize: 18,
                        mb: 1,
                        fontWeight: 500,
                        color: "#000000",
                      }}
                    >
                      Team Manager
                    </Typography>
                    <BasicSelect
                      value={values.manager}
                      name={"manager"}
                      size="small"
                      handleChange={handleChange}
                      items={filterUsers("manager")}
                    />
                  </Grid>
                )}
                {auth?.role !== "agent" && auth?.role !== "team_lead" && (
                  <Grid item xs={12} sm={6} md={4}>
                    <Typography
                      sx={{
                        fontSize: 18,
                        mb: 1,
                        fontWeight: 500,
                        color: "#000000",
                      }}
                    >
                      Team Lead
                    </Typography>
                    <BasicSelect
                      value={values.teamLead}
                      name={"teamLead"}
                      size="small"
                      handleChange={handleChange}
                      items={filterUsers("team_lead")}
                    />
                  </Grid>
                )}
                {auth?.role !== "agent" && (
                  <Grid item xs={12} sm={6} md={4}>
                    <Typography
                      sx={{
                        fontSize: 18,
                        mb: 1,
                        fontWeight: 500,
                        color: "#000000",
                      }}
                    >
                      Agents
                    </Typography>
                    <BasicSelect
                      value={values.agent}
                      name={"agent"}
                      size="small"
                      handleChange={handleChange}
                      items={filterUsers("agent")}
                    />
                  </Grid>
                )}
                <Grid item xs={12}>
                  <LoadButton
                    loading={loading}
                    type="submit"
                    variant="contained"
                    color="custom"
                    sx={{ width: "120px", marginBottom: "15px" }}
                  >
                    Apply
                  </LoadButton>
                </Grid>
              </Grid>
            </form>
          )}
        </Formik>
      </Box>
    </Box>
  );
};

export default AdvanceSearch;
