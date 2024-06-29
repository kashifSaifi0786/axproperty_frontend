import {
  Box,
  Chip,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  TextField,
  Typography,
  Autocomplete,
  Popper,
  Paper,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import React, { useEffect, useMemo, useState } from "react";
import BasicSelect from "../../components/BasicSelect";
import LoadButton from "../../components/LoadButton";
import { Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { API_AXIOS } from "../../http/interceptor";
import { MeetingSchema } from "../../utils/validation";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import { useNavigate, useSearchParams } from "react-router-dom";
import dayjs from "dayjs";
import { DateTimePicker } from "@mui/x-date-pickers";

import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import MapAuto from "../../components/MapAuto";
import Map from "../../components/Map";
import { meetingsApi } from "../../store/services/meetings";
import CustomAutocomplete from "../../components/CustomAutoCom";
import { useGetLeadsDataQuery } from "../../store/services/leads";
import { isAdmin } from "../../utils/menuItems";
import { useGetLeadDetailsByIdQuery } from "../../store/services/leadDetail";
import { useGetMeetingDetailsByIdQuery } from "../../store/services/meetingDetail";

const status = [
  { value: "schedule", label: "Meeting Schedule" },
  { value: "conducted", label: "Meeting Conducted" },
];

const AddMeeting = () => {
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type");
  const id = searchParams.get("id");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [lead, setLead] = useState({});
  const { auth } = useSelector((state) => state.auth);
  const { users } = useSelector((state) => state.users);
  // const { leads } = useSelector((state) => state.leads);
  //below two status used for autocomplete
  const [leadVal, setLeadVal] = useState(null);
  const [inputValue, setInputValue] = React.useState("");
  const [search, setSearch] = useState("");
  // const [coordinates, setCoordinates] = useState({ lat: null, lng: null });
  const [leads, setLeads] = useState([]);
  const [page, setPage] = useState(1);
  const { data, isFetching } = useGetLeadsDataQuery({
    skipType: true,
    search,
    page,
    ...(!isAdmin.includes(auth?.role) && { individual: true }),
  });
  const { data: leadFetch } = useGetLeadDetailsByIdQuery(
    type === "lead" && id ? id : undefined,
    {
      skip: type !== "lead" || !id,
    }
  );
  const { data: meeting, refetch } = useGetMeetingDetailsByIdQuery(
    type === "meeting" && id ? id : undefined,
    {
      skip: type !== "meeting" || !id,
    }
  );
  const [loading, setLoading] = useState(false);
  const [values, setValues] = useState({
    lead: "",
    productPitch: "",
    clientAddress: "",
    clientCity: "",
    clientCountry: "",
    status: "",
    self: false,
    scheduleDate: dayjs(Date.now()),
    location: "",
    coordinates: { lat: null, lng: null },
    remarks: "",
    agents: [],
  });

  useEffect(() => {
    if (data?.data?.length > 0) {
      setLeads((prev) => [...prev, ...data?.data]);
    }
  }, [data]);

  useEffect(() => {
    if (leadFetch && !isFetching) {
      setLead(leadFetch);
      setValues((state) => {
        return {
          ...state,
          lead: leadFetch?._id,
          self: leadFetch?.self,
          agents:
            leadFetch?.assign?.role === "agent" ? [leadFetch?.assign?._id] : [],
        };
      });
    }
  }, [leadFetch, isFetching]);

  useEffect(() => {
    if (meeting) {
      const { createdBy, lead, meetings: meets, ...rest } = meeting;
      const firstMeet = meets[0] || {};
      const coorStr = firstMeet.coordinates;
      const coordinates = {
        lat: parseFloat(coorStr?.lat) || null,
        lng: parseFloat(coorStr?.lng) || null,
      };
      setLead(lead);

      setValues({
        ...rest,
        lead: lead?._id,
        location: firstMeet.location,
        remarks: firstMeet.remarks,
        status: firstMeet.status,
        coordinates: coordinates,
        scheduleDate: dayjs(firstMeet?.scheduleDate),
      });
    }
  }, [meeting]);

  useEffect(() => {
    const debounceTime = setTimeout(() => {
      setPage(1);
      setSearch(inputValue);
      if (leads.length > 0) {
        setLeads([]);
      }
    }, 500);

    return () => {
      clearTimeout(debounceTime);
    };
  }, [inputValue]);

  // useEffect(() => {
  //   if (type === "lead" && id) {
  //     const lead = leads.find((lead) => lead._id === id);
  //     if (lead) {
  //       setLead(lead);
  //       setLeadVal({ id: lead._id, label: lead.clientName });
  //       setValues((state) => ({
  //         ...state,
  //         lead: lead._id,
  //         self: lead.self,
  //         agents: lead?.assign?.role === "agent" ? [lead.assign._id] : [],
  //       }));
  //     }
  //   } else if (type === "meeting" && id) {
  //     const meeting = meetings.find((meet) => meet._id === id);
  //     if (meeting) {
  //       const { createdBy, lead, meetings: meets, ...rest } = meeting;
  //       const firstMeet = meets[0] || {};
  //       console.log(firstMeet);
  //       const coorStr = firstMeet.coordinates;
  //       const coordinates = {
  //         lat: parseFloat(coorStr?.lat) || null,
  //         lng: parseFloat(coorStr?.lng) || null,
  //       };
  //       setLead(lead);
  //       setLeadVal({ id: lead?._id, label: lead?.clientName });
  //       setValues({
  //         ...rest,
  //         lead: lead?._id,
  //         location: firstMeet.location,
  //         remarks: firstMeet.remarks,
  //         status: firstMeet.status,
  //         coordinates: coordinates,
  //         scheduleDate: dayjs(firstMeet?.scheduleDate),
  //       });
  //     }
  //   }
  // }, [type, id]);

  const onLoadMore = () => {
    setPage((page) => page + 1);
  };

  const filterUsers = (value) => {
    return users?.map((user) => ({ value: user._id, label: user.name }));
  };
  return (
    <>
      <Typography
        sx={{ fontSize: "30px", fontWeight: "800", lineHeight: "39.84px" }}
      >
        Meetings
      </Typography>
      <Breadcrumbs />
      <Box
        sx={{
          p: "2.8rem",
          border: "1px solid",
          borderColor: "custom.main",
          borderRadius: 2,
          bgcolor: "#FCFAFA",
          marginTop: "1rem",
          "@media(max-width: 600px)": {
            p: "18px",
          },
        }}
      >
        <Formik
          initialValues={values}
          enableReinitialize={true}
          validationSchema={MeetingSchema}
          onSubmit={async (values) => {
            setLoading(true);
            try {
              if (type === "meeting" && id) {
                const { data } = await API_AXIOS.put(
                  `${Apis.updateMeetingById}${id}`,
                  {
                    ...values,
                  }
                );

                toast.success(data);
              } else {
                console.log("vaules", values);
                const { data } = await API_AXIOS.post(Apis.meeting, {
                  ...values,
                  self: lead?.self,
                });
                toast.success(data);
              }
              dispatch(meetingsApi.util.invalidateTags(["Meetings"]));

              if (type === "meeting" && id) {
                refetch();
              }

              navigate("/meetings");
            } catch (err) {
              toast.error(err.response.data || "Something went wrong");
            }
            setLoading(false);
          }}
        >
          {({
            values,
            errors,
            touched,
            setFieldValue,
            handleChange,
            handleBlur,
            handleSubmit,
          }) => (
            <form onSubmit={handleSubmit}>
              <Grid container rowSpacing={4} columnSpacing={4}>
                <Grid item xs={12} sx={{ fontSize: "1.5rem", fontWeight: 700 }}>
                  Meeting Details
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <CustomAutocomplete
                    options={leads || []}
                    label={"clientName"}
                    value={lead}
                    // secondaryLabel={}
                    title={"Lead"}
                    keyValue={"_id"}
                    onSearchChange={setInputValue}
                    onOptionSelect={(newValue) => {
                      setLeadVal(newValue);
                      setFieldValue("lead", newValue?._id || "");

                      setLead(newValue);
                      if (newValue?.assign?.role === "agent") {
                        setFieldValue("agents", [newValue?.assign?._id]);
                      } else {
                        setFieldValue("agents", []);
                      }
                      setFieldValue("self", newValue?.self ? true : false);
                    }}
                    onLoadMore={onLoadMore}
                    isFetching={isFetching}
                    hasNextPage={data?.pagination?.hasNext}
                  />
                  {/* <Autocomplete
                    value={leadVal}
                    onChange={(event, newValue) => {
                      setLeadVal(newValue);
                      const lead =
                        data?.data?.find((lead) => lead._id === newValue?.id) ||
                        {};
                      setLead(lead);
                      if (lead?.assign?.role === "agent") {
                        setFieldValue("agents", [lead.assign._id]);
                      } else {
                        setFieldValue("agents", []);
                      }
                      setFieldValue("self", lead?.self ? true : false);
                    }}
                    inputValue={inputValue}
                    onInputChange={(event, newInputValue) => {
                      setInputValue(newInputValue);
                    }}
                    options={modifiedLeads || []}
                    getOptionLabel={(option) => option.label}
                    placeholder="hi"
                    size="small"
                    renderInput={(params) => (
                      <TextField {...params} label="Select an option" />
                    )}
                  /> */}
                  {errors.lead && touched.lead ? (
                    <Box sx={{ color: "red" }}>{errors.lead}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    label="Product Pitch"
                    name="productPitch"
                    value={values.productPitch}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.productPitch && touched.productPitch ? (
                    <Box sx={{ color: "red" }}>{errors.productPitch}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    label="Client Address"
                    name="clientAddress"
                    value={values.clientAddress}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.clientAddress && touched.clientAddress ? (
                    <Box sx={{ color: "red" }}>{errors.clientAddress}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    value={values.clientCity}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    label="Client City"
                    fullWidth
                    name="clientCity"
                    size="small"
                  />
                  {errors.clientCity && touched.clientCity ? (
                    <Box sx={{ color: "red" }}>{errors.clientCity}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    value={values.clientCountry}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    name="clientCountry"
                    label="Client Country"
                    fullWidth
                    size="small"
                  />
                  {errors.clientCountry && touched.clientCountry ? (
                    <Box sx={{ color: "red" }}>{errors.clientCountry}</Box>
                  ) : null}
                </Grid>
                {/* <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    value={values.location}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    name="location"
                    label="Meeting Location"
                    fullWidth
                    size="small"
                  />
                  {errors.location && touched.location ? (
                    <Box sx={{ color: "red" }}>{errors.location}</Box>
                  ) : null}
                </Grid> */}
                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    value={values.remarks}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    name="remarks"
                    label="Remarks"
                    fullWidth
                    size="small"
                  />
                  {errors.remarks && touched.remarks ? (
                    <Box sx={{ color: "red" }}>{errors.remarks}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <BasicSelect
                    value={values.status}
                    name={"status"}
                    label={"Status"}
                    size="small"
                    handleChange={handleChange}
                    items={status}
                  />
                  {errors.status && touched.status ? (
                    <Box sx={{ color: "red" }}>{errors.status}</Box>
                  ) : null}
                </Grid>
                {values.status === "schedule" && (
                  <Grid item xs={12} sm={6} md={4}>
                    <DateTimePicker
                      value={values.scheduleDate}
                      disablePast
                      format="DD/MM/YYYY HH:mm A"
                      onChange={(newValue) =>
                        setFieldValue("scheduleDate", newValue)
                      }
                      sx={{ width: "100%" }}
                      slotProps={{
                        field: {
                          size: "small",
                        },
                      }}
                    />
                    {/* <DatePicker
                      value={values.scheduleDate}
                      disablePast
                      onChange={(newValue) =>
                        setFieldValue("scheduleDate", newValue)
                      }
                      sx={{ width: "100%" }}
                      slotProps={{
                        field: {
                          size: "small",
                        },
                      }}
                    /> */}
                  </Grid>
                )}

                <>
                  <Grid
                    item
                    xs={12}
                    md={12}
                    sx={{ fontSize: "1.5rem", fontWeight: 700 }}
                  >
                    Agents
                  </Grid>

                  <Grid item xs={12} sm={6} md={4}>
                    <FormControl sx={{ width: "100%" }} size="small">
                      <InputLabel id="demo-multiple-chip-label">
                        Agents
                      </InputLabel>
                      <Select
                        multiple
                        value={values.agents}
                        onChange={(event) => {
                          const {
                            target: { value },
                          } = event;
                          setFieldValue(
                            "agents",
                            typeof value === "string" ? value.split(",") : value
                          );
                        }}
                        input={
                          <OutlinedInput
                            id="select-multiple-chip"
                            label="Chip"
                          />
                        }
                        renderValue={(selected) => (
                          <Box
                            sx={{
                              display: "flex",
                              flexWrap: "wrap",
                              gap: 0.5,
                            }}
                          >
                            {selected?.map((value) => (
                              <Chip
                                key={value}
                                label={
                                  users?.filter((user) => user._id === value)[0]
                                    ?.name
                                }
                              />
                            ))}
                          </Box>
                        )}
                      >
                        {filterUsers("agent")?.map((item) => (
                          <MenuItem key={item.value} value={item.value}>
                            {item.label}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                </>

                <Grid
                  item
                  xs={12}
                  md={12}
                  sx={{ fontSize: "1.5rem", fontWeight: 700 }}
                >
                  Location
                </Grid>
                <Grid item xs={4}>
                  <MapAuto
                    location={values.location}
                    setCoordinates={setFieldValue}
                    setLocation={setFieldValue}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Map coordinates={values.coordinates} />
                </Grid>
                <Grid item xs={12}>
                  <LoadButton
                    loading={loading}
                    type="submit"
                    variant="contained"
                    color="custom"
                  >
                    Submit
                  </LoadButton>
                </Grid>
              </Grid>
            </form>
          )}
        </Formik>
      </Box>
    </>
  );
};

export default AddMeeting;
