import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Grid,
  TextField,
  Typography,
  Autocomplete,
} from "@mui/material";
import BasicSelect from "../../components/BasicSelect";
import LoadButton from "../../components/LoadButton";
import {
  bookingEntryStatus,
  paymentMode,
  paymentStatus,
  token,
} from "../../utils/menuItems";
import { Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import { useNavigate, useSearchParams } from "react-router-dom";
import dayjs from "dayjs";
import { DatePicker } from "@mui/x-date-pickers";
import { API_AXIOS_MULTIPART } from "../../http/interceptor";
import { getBookigs } from "../../store/reducers/booking";
import { BookingSchema } from "../../utils/validation";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import { useGetMeetsDataQuery } from "../../store/services/meetingsForBooking";
import CustomAutocomplete from "../../components/CustomAutoCom";
import { bookingsApi } from "../../store/services/booking";
import {
  calculateBookingPercentage,
  calculateBookingValues,
  calculateNetCommission,
} from "../../utils/commonMethods";
import { useGetMeetingDetailsByIdQuery } from "../../store/services/meetingDetail";
import { useGetBookingDetailsByIdQuery } from "../../store/services/bookingDetail";
import { useGetDashboardBookingQuery } from "../../store/services/bookingDashboard";

const BORDER_COLOR = "#FFC857";

const AddBooking = () => {
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type");
  const id = searchParams.get("id");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { auth } = useSelector((state) => state.auth);
  const { users } = useSelector((state) => state.users);
  // const { meetings } = useSelector((state) => state.meetings);
  // const { bookings } = useSelector((state) => state.bookings);
  const { developers } = useSelector((state) => state.developers);
  const [loading, setLoading] = useState(false);
  const [agentCounts, setAgentCounts] = useState([]);
  const { refetch: dashBookRefetch } = useGetDashboardBookingQuery();

  const [meetings, setMeetings] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const { data, isFetching } = useGetMeetsDataQuery({
    page,
    search,
  });
  const { data: meeting } = useGetMeetingDetailsByIdQuery(
    type === "meeting" && id ? id : undefined,
    {
      skip: type !== "meeting" || !id,
    }
  );

  const { data: booking, refetch } = useGetBookingDetailsByIdQuery(
    type === "booking" && id ? id : undefined,
    {
      skip: type !== "booking" || !id,
    }
  );

  //autocompelete
  const [meetingVal, setMeetingVal] = useState({});
  const [inputValue, setInputValue] = React.useState("");
  //files
  const [passport, setPassport] = useState([]);
  const [passport2, setPassport2] = useState([]);
  const [emiratesID, setEmiratesID] = useState([]);
  const [emiratesID2, setEmiratesID2] = useState([]);
  const [visa, setVisa] = useState([]);
  const [visa2, setVisa2] = useState([]);
  //files error;
  const [err, setErr] = useState({});
  const [values, setValues] = useState({
    developer: "",
    relationshipManager: "",
    meeting: type === "meeting" ? id || "" : "",
    projectName: "",
    unit: 0,
    areaSQFT: 0,
    total: 0,
    propertyDetails: "",
    paymentPlan: "",
    paymentMode: "",
    token: false,
    bookingAmount: 0,
    clientLoyalty: 0,
    clientLoyaltyPerc: 0,
    brokerReferral: 0,
    brokerReferralPerc: 0,
    commission: 0,
    commissionPerc: 0,
    date: dayjs(Date.now()),
    inputStatus: "",
    paymentStatus: "",
    remarks: "",
    passportNumber: "",
    dateOfBirth: dayjs(Date.now()),
    typeOfProperty: "",
    address: "",
    passport: "",
    passport2: "",
    emiratesID: "",
    emiratesID2: "",
    visa: "",
    visa2: "",

    agents: [],
  });
  //multi images start
  const [imageFields, setImageFields] = useState([{ images: [] }]);
  const [otherDocs, setOtherDocs] = useState([{ images: [] }]);

  useEffect(() => {
    if (data?.data?.length > 0) {
      let arr = [...data.data];
      arr = arr.map((meet) => ({
        ...meet,
        _id: meet._id,
        label: `${meet.lead?.clientName} (${meet.clientAddress})`,
      }));

      setMeetings((prev) => [...prev, ...arr]);
    }
  }, [data]);

  useEffect(() => {
    if (meeting) {
      let meet = {
        ...meeting,
        label: `${meeting.lead?.clientName} (${meeting.clientAddress})`,
      };
      setMeetingVal(meet);
    }
  }, [meeting]);

  useEffect(() => {
    if (booking) {
      const { meeting, ...rest } = booking;
      let meet = meeting || {};
      setMeetingVal({
        ...meet,
        label: `${booking?.lead?.clientName} (${meet.clientAddress})`,
      });

      let paymentProofInitialValue = rest.paymentProofArr?.map((item) => ({
        images: [],
      }));
      let otherDocsInitialValue = rest.otherDocs?.map((item) => ({
        images: [],
      }));
      setImageFields(paymentProofInitialValue);
      setOtherDocs(otherDocsInitialValue);
      setValues({
        ...rest,
        meeting: meeting?._id,
        date: dayjs(rest.date),
        dateOfBirth: dayjs(rest.dateOfBirth),

        agents: booking.agents?.map((ag) => ({
          _id: ag._id,
          commission: ag.commission,
          commissionPerc: calculateBookingPercentage(
            ag.commission,
            booking.commission
          ),
          // commissionPerc: (ag.commission / booking.commission) * 100,
        })),
      });
      setAgentCounts(booking.agents?.map((ag, index) => index + 1));
    }
  }, [booking]);

  useEffect(() => {
    const debounceTime = setTimeout(() => {
      setPage(1);
      setSearch(inputValue);
      if (meetings.length > 0) {
        setMeetings([]);
      }
    }, 500);

    return () => {
      clearTimeout(debounceTime);
    };
  }, [inputValue]);

  const onLoadMore = () => {
    setPage((page) => page + 1);
  };

  const handleImageChange = (index, e, fields, setFields) => {
    const newImageFields = [...fields];
    newImageFields[index].images = [...Array.from(e.target.files)];
    setFields(newImageFields);
  };

  const addImageField = (fields, setField, limit = 4) => {
    if (fields.length < limit) {
      setField([...fields, { images: [] }]);
    }
  };

  //multi images end

  // const modifiedMeetings = useMemo(() => {
  //   // if (auth?.role === "sup_admin") {
  //   return meetings.map((meet) => ({
  //     id: meet._id,
  //     label: `${meet.lead?.clientName}(${meet.clientAddress})`,
  //   }));
  //   // }
  //   // return (
  //   //   meetings
  //   //      .filter((meet) => meet.createdBy?._id === auth?._id)
  //   //     .map((meet) => ({
  //   //       id: meet._id,
  //   //       label: `${meet.lead?.clientName}(${meet.clientAddress})`,
  //   //     }))
  //   // );
  // }, [meetings]);

  // useEffect(() => {
  //   if (type === "booking" && id) {
  //     const booking = bookings.find((book) => book._id === id);
  //     if (booking) {
  //       const { meeting, ...rest } = booking;
  //       const filteredMeeting = modifiedMeetings.find(
  //         (meet) => meet.id === meeting?._id
  //       );
  //       // console.log
  //       let paymentProofInitialValue = rest.paymentProofArr?.map((item) => ({
  //         images: [],
  //       }));
  //       let otherDocsInitialValue = rest.otherDocs?.map((item) => ({
  //         images: [],
  //       }));
  //       setImageFields(paymentProofInitialValue);
  //       setOtherDocs(otherDocsInitialValue);
  //       setMeetingVal(filteredMeeting);
  //       setValues({
  //         ...rest,
  //         meeting: meeting?._id,
  //         date: dayjs(rest.date),
  //         dateOfBirth: dayjs(rest.dateOfBirth),

  //         agents: booking.agents?.map((ag) => ({
  //           _id: ag._id,
  //           commission: ag.commission,
  //           commissionPerc: (ag.commission / booking.commission) * 100,
  //         })),
  //       });
  //       setAgentCounts(booking.agents?.map((ag, index) => index + 1));
  //     }
  //   }
  // }, [type, id, bookings, modifiedMeetings]);

  const filterUsers = (value) => {
    return users?.map((user) => ({ value: user._id, label: user.name }));
  };

  const modifiedDevelopers = useMemo(() => {
    return developers?.map((dev) => ({
      value: dev._id,
      label: dev.name,
    }));
  }, [developers]);

  return (
    <>
      <Typography
        sx={{ fontSize: "30px", fontWeight: "800", lineHeight: "39.84px" }}
      >
        Bookings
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
          validationSchema={BookingSchema}
          onSubmit={async (values) => {
            //file validation
            // if (!values.passport && passport.length === 0) {
            //   setErr((err) => ({ ...err, passport: "Passport is required" }));
            //   return;
            // } else {
            //   setErr((err) => ({ ...err, passport: "" }));
            // }
            // if (!values.emiratesID && emiratesID.length === 0) {
            //   setErr((err) => ({
            //     ...err,
            //     emiratesID: "Emirates ID is required",
            //   }));
            //   return;
            // } else {
            //   setErr((err) => ({ ...err, emiratesID: "" }));
            // }
            // if (!values.visa && visa.length === 0) {
            //   setErr((err) => ({ ...err, visa: "Visa is required" }));
            //   return;
            // } else {
            //   setErr((err) => ({ ...err, visa: "" }));
            // }

            let imageIndex = [];
            let otherDocsIndex = [];
            setLoading(true);

            const formData = new FormData();
            formData.append("data", JSON.stringify(values));
            formData.append("passport", passport);
            formData.append("passport2", passport2);
            formData.append("emiratesID", emiratesID);
            formData.append("emiratesID2", emiratesID2);
            formData.append("visa", visa);
            formData.append("visa2", visa2);

            imageFields?.forEach((item, index) => {
              let images = item.images;
              if (images && images.length > 0) {
                formData.append("paymentProofArr", images[0]);
                imageIndex.push(index);
              }
            });
            otherDocs?.forEach((item, index) => {
              let images = item.images;
              if (images && images.length > 0) {
                formData.append("otherDocs", images[0]);
                otherDocsIndex.push(index);
              }
            });
            formData.append("imageIndex", JSON.stringify(imageIndex));
            formData.append("otherDocsIndex", JSON.stringify(otherDocsIndex));
            try {
              if (type === "booking" && id) {
                const { data } = await API_AXIOS_MULTIPART.post(
                  `${Apis.booking}/updateBookingById/${values._id}`,
                  formData
                );
                toast.success(data);
                refetch();
              } else {
                const { data } = await API_AXIOS_MULTIPART.post(
                  Apis.booking,
                  formData
                );
                toast.success(data);
              }
              dispatch(bookingsApi.util.invalidateTags(["Bookings"]));
              dashBookRefetch();

              navigate("/bookings");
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
                  <Box
                    sx={{
                      borderBottom: {
                        xs: `1px solid ${BORDER_COLOR}`,
                        md: `2px solid ${BORDER_COLOR}`,
                      },
                      width: "fit-content",
                    }}
                  >
                    Developer Information
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <BasicSelect
                    name="developer"
                    label={"Developer"}
                    size="small"
                    value={values.developer}
                    handleChange={handleChange}
                    items={modifiedDevelopers}
                  />
                  {errors.developer && touched.developer ? (
                    <Box sx={{ color: "red" }}>{errors.developer}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    label="Relationship Manager"
                    name="relationshipManager"
                    value={values.relationshipManager}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.relationshipManager && touched.relationshipManager ? (
                    <Box sx={{ color: "red" }}>
                      {errors.relationshipManager}
                    </Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sx={{ fontSize: "1.5rem", fontWeight: 700 }}>
                  <Box
                    sx={{
                      borderBottom: {
                        xs: `1px solid ${BORDER_COLOR}`,
                        md: `2px solid ${BORDER_COLOR}`,
                      },
                      width: "fit-content",
                    }}
                  >
                    Unit Information
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <CustomAutocomplete
                    options={meetings || []}
                    label={"label"}
                    value={meetingVal}
                    // secondaryLabel={}
                    title={"Meeting"}
                    keyValue={"_id"}
                    onSearchChange={setInputValue}
                    onOptionSelect={(newValue) => {
                      setMeetingVal(newValue);
                      setFieldValue("meeting", newValue?._id || "");
                    }}
                    onLoadMore={onLoadMore}
                    isFetching={isFetching}
                    hasNextPage={data?.pagination?.hasNext}
                  />
                  {/* <Autocomplete
                    value={meetingVal}
                    onChange={(event, newValue) => {
                      setMeetingVal(newValue);
                      setFieldValue("meeting", newValue?.id || "");
                    }}
                    inputValue={inputValue}
                    onInputChange={(event, newInputValue) => {
                      setInputValue(newInputValue);
                    }}
                    id="controllable-states-demo"
                    options={modifiedMeetings}
                    renderOption={(props, option) => (
                      <Box
                        component="li"
                        sx={{
                          display: "flex",
                          alignItems: "end",
                          justifyContent: "space-between",
                        }}
                        {...props}
                        key={option.id}
                      >
                        {option.label}
                      </Box>
                    )}
                    isOptionEqualToValue={(option, value) => {
                      return value?.id === option.id || value?.id === "";
                    }}
                    size="small"
                    renderInput={(params) => (
                      <TextField {...params} label="Meeting" />
                    )}
                  /> */}
                  {errors.meeting && touched.meeting ? (
                    <Box sx={{ color: "red" }}>{errors.meeting}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    label="Project Name"
                    name="projectName"
                    value={values.projectName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.projectName && touched.projectName ? (
                    <Box sx={{ color: "red" }}>{errors.projectName}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    label="Unit Number"
                    name="unit"
                    value={values.unit}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    type="number"
                    fullWidth
                    size="small"
                  />
                  {errors.unit && touched.unit ? (
                    <Box sx={{ color: "red" }}>{errors.unit}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    label="Area SQFt"
                    name="areaSQFT"
                    value={values.areaSQFT}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    type="number"
                    fullWidth
                    size="small"
                  />
                  {errors.areaSQFT && touched.areaSQFT ? (
                    <Box sx={{ color: "red" }}>{errors.areaSQFT}</Box>
                  ) : null}
                </Grid>
                {/* Total */}
                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    label="Total"
                    name="total"
                    value={values.total}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    type="number"
                    size="small"
                  />
                  {errors.total && touched.total ? (
                    <Box sx={{ color: "red" }}>{errors.total}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    label="Payment Plan"
                    name="paymentPlan"
                    value={values.paymentPlan}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.paymentPlan && touched.paymentPlan ? (
                    <Box sx={{ color: "red" }}>{errors.paymentPlan}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    label="Type Of Property"
                    name="typeOfProperty"
                    value={values.typeOfProperty}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.typeOfProperty && touched.typeOfProperty ? (
                    <Box sx={{ color: "red" }}>{errors.typeOfProperty}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <BasicSelect
                    value={values.paymentMode}
                    name={"paymentMode"}
                    label={"Payment Mode"}
                    size="small"
                    handleChange={handleChange}
                    items={paymentMode}
                  />
                  {errors.paymentMode && touched.paymentMode ? (
                    <Box sx={{ color: "red" }}>{errors.paymentMode}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <BasicSelect
                    value={values.token}
                    name={"token"}
                    label={"Token"}
                    size="small"
                    handleChange={(e) => {
                      if (!e.target.value) {
                        setFieldValue("bookingAmount", 0);
                      }
                      handleChange(e);
                    }}
                    items={token}
                  />
                  {errors.token && touched.token ? (
                    <Box sx={{ color: "red" }}>{errors.token}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    value={values.clientLoyalty}
                    onChange={(e) => {
                      let clientLoyaltyPerc = calculateBookingPercentage(
                        e.target.value,
                        values.total
                      );
                      setFieldValue("clientLoyaltyPerc", clientLoyaltyPerc);
                      handleChange(e);
                    }}
                    onBlur={handleBlur}
                    name="clientLoyalty"
                    label="Client Loyalty"
                    type="number"
                    fullWidth
                    size="small"
                  />
                  {errors.clientLoyalty && touched.clientLoyalty ? (
                    <Box sx={{ color: "red" }}>{errors.clientLoyalty}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    value={values.clientLoyaltyPerc}
                    onChange={(e) => {
                      let clientLoyalty = calculateBookingValues(
                        e.target.value,
                        values.total
                      );
                      setFieldValue("clientLoyalty", clientLoyalty);
                      handleChange(e);
                    }}
                    onBlur={handleBlur}
                    name="clientLoyaltyPerc"
                    label="Client Loyalty %"
                    type="number"
                    fullWidth
                    size="small"
                  />
                  {errors.clientLoyaltyPerc && touched.clientLoyaltyPerc ? (
                    <Box sx={{ color: "red" }}>{errors.clientLoyaltyPerc}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    value={values.brokerReferral}
                    onChange={(e) => {
                      let brokerReferralPerc = calculateBookingPercentage(
                        e.target.value,
                        values.total
                      );
                      setFieldValue("brokerReferralPerc", brokerReferralPerc);
                      handleChange(e);
                    }}
                    onBlur={handleBlur}
                    name="brokerReferral"
                    label="Broker Referral"
                    type="number"
                    fullWidth
                    size="small"
                  />
                  {errors.brokerReferral && touched.brokerReferral ? (
                    <Box sx={{ color: "red" }}>{errors.brokerReferral}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    value={values.brokerReferralPerc}
                    onChange={(e) => {
                      let brokerReferral = calculateBookingValues(
                        e.target.value,
                        values.total
                      );
                      setFieldValue("brokerReferral", brokerReferral);
                      handleChange(e);
                    }}
                    onBlur={handleBlur}
                    name="brokerReferralPerc"
                    label="Broker Referral %"
                    type="number"
                    fullWidth
                    size="small"
                  />
                  {errors.brokerReferralPerc && touched.brokerReferralPerc ? (
                    <Box sx={{ color: "red" }}>{errors.brokerReferralPerc}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    value={values.commission}
                    onChange={(e) => {
                      let commissionPerc = calculateBookingPercentage(
                        e.target.value,
                        values.total
                      );
                      setFieldValue("commissionPerc", commissionPerc);
                      handleChange(e);
                    }}
                    onBlur={handleBlur}
                    name="commission"
                    label="Commission"
                    type="number"
                    fullWidth
                    size="small"
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    value={values.commissionPerc}
                    onChange={(e) => {
                      let commission = calculateBookingValues(
                        e.target.value,
                        values.total
                      );
                      setFieldValue("commission", commission);
                      handleChange(e);
                    }}
                    onBlur={handleBlur}
                    name="commissionPerc"
                    label="Commssion %"
                    type="number"
                    fullWidth
                    size="small"
                  />
                  {errors.commission && touched.commission ? (
                    <Box sx={{ color: "red" }}>{errors.commission}</Box>
                  ) : null}
                </Grid>

                {/* <Grid
                  item
                  xs={0}
                  md={4}
                  sx={{ display: { xs: "none", md: "grid" } }}
                /> */}
                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    label="Booking Details"
                    name="propertyDetails"
                    value={values.propertyDetails}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    multiline
                    rows={4}
                    fullWidth
                    size="small"
                  />
                  {errors.propertyDetails && touched.propertyDetails ? (
                    <Box sx={{ color: "red" }}>{errors.propertyDetails}</Box>
                  ) : null}
                </Grid>
                {values.token && (
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      value={values.bookingAmount}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      label="Booking Amount"
                      type="number"
                      fullWidth
                      name="bookingAmount"
                      size="small"
                    />
                    {errors.bookingAmount && touched.bookingAmount ? (
                      <Box sx={{ color: "red" }}>{errors.bookingAmount}</Box>
                    ) : null}
                  </Grid>
                )}

                {values.clientLoyalty >= 0 && values.commission >= 0 && (
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      label="Net Commission"
                      value={
                        calculateNetCommission(
                          values.commission,
                          values.clientLoyalty,
                          values.brokerReferral
                        )
                        // values.commission -
                        // (values.clientLoyalty + values.brokerReferral)
                      }
                      onBlur={handleBlur}
                      fullWidth
                      InputProps={{
                        readOnly: true,
                      }}
                      size="small"
                    />
                  </Grid>
                )}

                <Grid
                  item
                  xs={12}
                  sx={{
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                  }}
                >
                  <Box
                    sx={{
                      borderBottom: {
                        xs: `1px solid ${BORDER_COLOR}`,
                        md: `2px solid ${BORDER_COLOR}`,
                      },
                      width: "fit-content",
                    }}
                  >
                    Payment Proof
                  </Box>
                  <Button
                    variant="contained"
                    size="small"
                    color="custom"
                    onClick={() =>
                      addImageField(imageFields, setImageFields, 9)
                    }
                  >
                    Add More
                  </Button>
                </Grid>

                {/* payment mutlpile */}
                {imageFields.map((field, index) => (
                  <Grid key={index} item xs={12} sm={6} md={4}>
                    <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>
                      Payment Proof
                    </Box>
                    <TextField
                      onChange={(e) =>
                        handleImageChange(index, e, imageFields, setImageFields)
                      }
                      type="file"
                      accept=".png, .jpg, .jpeg"
                      fullWidth
                      size="small"
                    />
                  </Grid>
                ))}

                {/* files */}
                <Grid item xs={12} sx={{ fontSize: "1.5rem", fontWeight: 700 }}>
                  <Box
                    sx={{
                      borderBottom: {
                        xs: `1px solid ${BORDER_COLOR}`,
                        md: `2px solid ${BORDER_COLOR}`,
                      },
                      width: "fit-content",
                    }}
                  >
                    Client Information
                  </Box>
                </Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>
                    Passport 1
                  </Box>
                  <TextField
                    onChange={(e) => {
                      setErr((err) => ({ ...err, passport: "" }));
                      setPassport(e.target.files[0]);
                    }}
                    onBlur={handleBlur}
                    type="file"
                    accept=".png, .jpg, .jpeg"
                    fullWidth
                    size="small"
                  />
                  {err.passport ? (
                    <Box sx={{ color: "red" }}>{err.passport}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>
                    Passport 2
                  </Box>
                  <TextField
                    onChange={(e) => {
                      setErr((err) => ({ ...err, passport: "" }));
                      setPassport2(e.target.files[0]);
                    }}
                    onBlur={handleBlur}
                    type="file"
                    accept=".png, .jpg, .jpeg"
                    fullWidth
                    size="small"
                  />
                  {err.passport ? (
                    <Box sx={{ color: "red" }}>{err.passport2}</Box>
                  ) : null}
                </Grid>

                <Grid item sx={{ display: { xs: "none", md: "block" } }}></Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>
                    Emirates ID 1
                  </Box>
                  <TextField
                    onChange={(e) => {
                      setErr((err) => ({ ...err, emiratesID: "" }));
                      setEmiratesID(e.target.files[0]);
                    }}
                    onBlur={handleBlur}
                    name="remarks"
                    type="file"
                    fullWidth
                    size="small"
                  />
                  {err.emiratesID ? (
                    <Box sx={{ color: "red" }}>{err.emiratesID}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>
                    Emirates ID 2
                  </Box>
                  <TextField
                    onChange={(e) => {
                      setErr((err) => ({ ...err, emiratesID2: "" }));
                      setEmiratesID2(e.target.files[0]);
                    }}
                    onBlur={handleBlur}
                    type="file"
                    fullWidth
                    size="small"
                  />
                  {err.emiratesID2 ? (
                    <Box sx={{ color: "red" }}>{err.emiratesID2}</Box>
                  ) : null}
                </Grid>

                <Grid item sx={{ display: { xs: "none", md: "block" } }}></Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>
                    Visa 1
                  </Box>
                  <TextField
                    // value={values.remarks}
                    onChange={(e) => {
                      setErr((err) => ({ ...err, visa: "" }));
                      setVisa(e.target.files[0]);
                    }}
                    onBlur={handleBlur}
                    type="file"
                    fullWidth
                    size="small"
                  />
                  {err.visa ? (
                    <Box sx={{ color: "red" }}>{err.visa}</Box>
                  ) : null}
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>
                    Visa 2
                  </Box>
                  <TextField
                    // value={values.remarks}
                    onChange={(e) => {
                      setErr((err) => ({ ...err, visa2: "" }));
                      setVisa2(e.target.files[0]);
                    }}
                    onBlur={handleBlur}
                    type="file"
                    fullWidth
                    size="small"
                  />
                  {err.visa2 ? (
                    <Box sx={{ color: "red" }}>{err.visa2}</Box>
                  ) : null}
                </Grid>

                <Grid item sx={{ display: { xs: "none", md: "block" } }}></Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    label="Passport Number"
                    name="passportNumber"
                    value={values.passportNumber}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.passportNumber && touched.passportNumber ? (
                    <Box sx={{ color: "red" }}>{errors.passportNumber}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <DatePicker
                    value={values.dateOfBirth}
                    onChange={(newValue) =>
                      setFieldValue("dateOfBirth", newValue)
                    }
                    label={"Date of Birth"}
                    sx={{ width: "100%" }}
                    format="DD/MM/YYYY"
                    slotProps={{
                      field: {
                        size: "small",
                      },
                    }}
                  />
                </Grid>
                <Grid item sx={{ display: { xs: "none", md: "block" } }}></Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    multiline
                    rows={2}
                    label="Address"
                    name="address"
                    value={values.address}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.address && touched.address ? (
                    <Box sx={{ color: "red" }}>{errors.address}</Box>
                  ) : null}
                </Grid>

                {/* Multiple other docs */}
                <Grid
                  item
                  xs={12}
                  sx={{
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                  }}
                >
                  <Box
                    sx={{
                      borderBottom: {
                        xs: `1px solid ${BORDER_COLOR}`,
                        md: `2px solid ${BORDER_COLOR}`,
                      },
                      width: "fit-content",
                    }}
                  >
                    Other Docs
                  </Box>
                  <Button
                    variant="contained"
                    size="small"
                    color="custom"
                    onClick={() => addImageField(otherDocs, setOtherDocs)}
                  >
                    Add More
                  </Button>
                </Grid>

                {/* payment mutlpile */}
                {otherDocs.map((field, index) => (
                  <Grid key={index} item xs={12} sm={6} md={4}>
                    <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>
                      Other Doc
                    </Box>
                    <TextField
                      onChange={(e) =>
                        handleImageChange(index, e, otherDocs, setOtherDocs)
                      }
                      type="file"
                      accept=".png, .jpg, .jpeg"
                      fullWidth
                      size="small"
                    />
                  </Grid>
                ))}

                <Grid item xs={12} sx={{ fontSize: "1.5rem", fontWeight: 700 }}>
                  <Box
                    sx={{
                      borderBottom: {
                        xs: `1px solid ${BORDER_COLOR}`,
                        md: `2px solid ${BORDER_COLOR}`,
                      },
                      width: "fit-content",
                    }}
                  >
                    Entry Status
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <BasicSelect
                    value={values.inputStatus}
                    name={"inputStatus"}
                    label={"Status"}
                    size="small"
                    handleChange={(e) => {
                      setFieldValue("paymentStatus", "");
                      handleChange(e);
                    }}
                    items={bookingEntryStatus}
                  />
                  {errors.token && touched.token ? (
                    <Box sx={{ color: "red" }}>{errors.token}</Box>
                  ) : null}
                </Grid>

                {(auth?.role === "sup_admin" ||
                  auth?.role === "sub_admin" ||
                  auth?.role === "sr_manager") && (
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      label="Remarks"
                      name="remarks"
                      value={values.remarks}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      fullWidth
                      size="small"
                    />
                    {errors.remarks && touched.remarks ? (
                      <Box sx={{ color: "red" }}>{errors.remarks}</Box>
                    ) : null}
                  </Grid>
                )}

                {values.inputStatus === "executed" &&
                  (auth?.role === "sup_admin" ||
                    auth?.role === "sub_admin" ||
                    auth?.role === "sr_manager") && (
                    <Grid item xs={12} sm={6} md={4}>
                      <BasicSelect
                        value={values.paymentStatus}
                        name={"paymentStatus"}
                        label={"Payment Status"}
                        size="small"
                        handleChange={handleChange}
                        items={paymentStatus}
                      />
                      {errors.paymentStatus && touched.paymentStatus ? (
                        <Box sx={{ color: "red" }}>{errors.paymentStatus}</Box>
                      ) : null}
                    </Grid>
                  )}

                <>
                  <Grid
                    item
                    xs={12}
                    sx={{
                      fontSize: "1.5rem",
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "end",
                    }}
                  >
                    <Box
                      sx={{
                        borderBottom: {
                          xs: `1px solid ${BORDER_COLOR}`,
                          md: `2px solid ${BORDER_COLOR}`,
                        },
                        width: "fit-content",
                      }}
                    >
                      Agents
                    </Box>
                    <Button
                      color="custom"
                      onClick={() => {
                        setFieldValue("agents", [
                          ...values.agents,
                          {
                            _id: "",
                            commission: "",
                            commissionPerc: "",
                          },
                        ]);
                        setAgentCounts((state) => [
                          ...state,
                          agentCounts.length + 1,
                        ]);
                      }}
                      sx={{ ml: 2 }}
                      variant="contained"
                      size="small"
                    >
                      Add agent
                    </Button>
                  </Grid>

                  {agentCounts.map((agent, index) => (
                    <Grid
                      item
                      xs={12}
                      key={agent}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "2rem",
                      }}
                    >
                      <Grid container spacing={4}>
                        <Grid item xs={12} sm={6} md={3}>
                          <BasicSelect
                            value={values.agents[index]?._id || ""}
                            name={"agents"}
                            label={"Agents"}
                            size="small"
                            handleChange={(e) => {
                              setFieldValue(
                                `agents[${index}]._id`,
                                e.target.value
                              );
                            }}
                            items={filterUsers("agent")}
                            // sx={{ width: 380 }}
                          />
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                          <TextField
                            value={values.agents[index]?.commission}
                            onChange={(e) => {
                              let commissionPerc = calculateBookingPercentage(
                                e.target.value,
                                values.commission
                              );
                              setFieldValue(
                                `agents[${index}].commissionPerc`,
                                !commissionPerc
                              );
                              setFieldValue(e.target.name, e.target.value);
                            }}
                            onBlur={handleBlur}
                            name={`agents[${index}].commission`}
                            label="Revenue"
                            type="number"
                            fullWidth
                            size="small"
                          />
                          {/* {errors.commission && touched.commission ? (
                          <Box sx={{ color: "red" }}>
                            {errors.clientCountry}
                          </Box>
                        ) : null} */}
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                          <TextField
                            value={values.agents[index]?.commissionPerc}
                            onChange={(e) => {
                              let commission = calculateBookingValues(
                                e.target.value,
                                values.commission
                              );
                              setFieldValue(
                                `agents[${index}].commission`,
                                commission
                              );
                              setFieldValue(e.target.name, e.target.value);
                            }}
                            onBlur={handleBlur}
                            name={`agents[${index}].commissionPerc`}
                            label="Revenue %"
                            type="number"
                            fullWidth
                            size="small"
                          />
                          {/* {errors.commission && touched.commission ? (
                          <Box sx={{ color: "red" }}>{errors.commission}</Box>
                        ) : null} */}
                        </Grid>

                        {/* Remove button */}
                        <Grid item xs={12} sm={6} md={3}>
                          <Button
                            color="custom"
                            onClick={() => {
                              const filter = values.agents.filter(
                                (agt, idx) => idx !== index
                              );
                              setFieldValue("agents", filter);
                              setAgentCounts(
                                agentCounts.filter((agt) => agt !== agent)
                              );
                            }}
                            variant="contained"
                            size="small"
                          >
                            Remove
                          </Button>
                        </Grid>
                      </Grid>
                    </Grid>
                  ))}
                </>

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

export default AddBooking;
