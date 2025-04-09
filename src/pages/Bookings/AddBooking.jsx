import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Grid,
  TextField,
  Typography,
  Autocomplete,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
} from "@mui/material";
import BasicSelect from "../../components/BasicSelect";
import LoadButton from "../../components/LoadButton";
import {
  bookingCategory,
  bookingEntryStatus,
  paymentMode,
  paymentStatus,
  token,
} from "../../utils/menuItems";
import { Formik, useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import { useNavigate, useSearchParams } from "react-router-dom";
import dayjs from "dayjs";
import { DatePicker } from "@mui/x-date-pickers";
import { API_AXIOS, API_AXIOS_MULTIPART } from "../../http/interceptor";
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
import FileUpload from "../../components/FileUpload";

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

  const [err, setErr] = useState({});
  const [bookingForm, setBookingForm] = useState("");
  const [clientFormsCount, setClientFormsCount] = useState(1);
  //multi images start
  const [imageFields, setImageFields] = useState([{ images: [] }]);
  const [otherDocs, setOtherDocs] = useState([{ images: [] }]);
  const [ownershipType, setOwnershipType] = useState("single");
  const [initialValues, setInitialValues] = useState({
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
    netCommission: 0,
    date: dayjs(Date.now()),
    inputStatus: "",
    category: "",
    paymentStatus: "",
    remarks: "",
    // passportNumber: "",
    // dateOfBirth: dayjs(Date.now()),
    typeOfProperty: "",
    // address: "",
    // clientName: "",
    // clientEmail: "",
    // clientMobile: "",
    agents: [],
  });
  const [clientInfo, setClientInfo] = useState([
    {
      clientName: "",
      clientEmail: "",
      clientMobile: "",
      passport: "",
      passport2: "",
      emiratesID: "",
      emiratesID2: "",
      visa: "",
      visa2: "",
      passportNumber: "",
      dateOfBirth: null,
      address: "",
      primary: false,
    },
  ]);

  const {
    values,
    errors,
    touched,
    setFieldValue,
    setValues,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useFormik({
    initialValues,
    validationSchema: BookingSchema,
    onSubmit: async (values) => {
      const ownershipDetails = clientInfo.map((client) => ({
        clientName: client.clientName,
        clientMobile: client.clientMobile,
        clientEmail: client.clientEmail,
        passport: client.passport,
        passport2: client.passport2,
        emiratesID: client.emiratesID,
        emiratesID2: client.emiratesID2,
        visa: client.visa,
        visa2: client.visa2,
        passportNumber: client.passportNumber,
        dateOfBirth: client.dateOfBirth,
        address: client.address,
        primary: client.primary,
      }));
      let sendData = {
        ...values,
        /////////////////////
        ownership: ownershipType,
        ownerShipDetails:
          clientFormsCount > 1 ? ownershipDetails : ownershipDetails[0],
        // otherDocs: otherDocs[0].images,
        // paymentProofArr: imageFields[0].images,
      };

      console.log("sendData", sendData);
      // let imageIndex = [];
      // let otherDocsIndex = [];
      // setLoading(true);

      // const formData = new FormData();
      // formData.append("data", JSON.stringify(values));
      // formData.append("passport", passport);
      // formData.append("passport2", passport2);
      // formData.append("emiratesID", emiratesID);
      // formData.append("emiratesID2", emiratesID2);
      // formData.append("visa", visa);
      // formData.append("visa2", visa2);
      // formData.append("bookingForm", bookingForm);

      // imageFields?.forEach((item, index) => {
      //   let images = item.images;
      //   if (images && images.length > 0) {
      //     formData.append("paymentProofArr", images[0]);
      //     imageIndex.push(index);
      //   }
      // });
      // otherDocs?.forEach((item, index) => {
      //   let images = item.images;
      //   if (images && images.length > 0) {
      //     formData.append("otherDocs", images[0]);
      //     otherDocsIndex.push(index);
      //   }
      // });
      // formData.append("imageIndex", JSON.stringify(imageIndex));
      // formData.append("otherDocsIndex", JSON.stringify(otherDocsIndex));
      try {
        if (type === "booking" && id) {
          // const { data } = await API_AXIOS_MULTIPART.post(
          //   `${Apis.booking}/updateBookingById/${values._id}`
          //   // formData
          // );
          // toast.success(data);
          // refetch();
        } else {
          const { data } = await API_AXIOS.post(Apis.bookingAdd, sendData);
          toast.success(data);
        }
        dispatch(bookingsApi.util.invalidateTags(["Bookings"]));
        dashBookRefetch();

        navigate("/bookings");
      } catch (err) {
        toast.error(err.response.data || "Something went wrong");
      }

      setLoading(false);
    },
  });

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
        developer: rest?.developer?._id,

        agents: booking.agents?.map((ag) => ({
          _id: ag._id,
          commission: ag.commission,
          commissionPerc: ag.commissionPerc,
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

  // Calculate netCommission
  useEffect(() => {
    const { commission, clientLoyalty, brokerReferral } = values;
    const calculatedNetCommission = commission - clientLoyalty - brokerReferral;

    setFieldValue("netCommission", calculatedNetCommission, false);
  }, [
    values.commission,
    values.clientLoyalty,
    values.brokerReferral,
    setFieldValue,
  ]);

  const handleOwnershipChange = (event) => {
    setOwnershipType(event.target.value);
    if (event.target.value === "joined") {
      setClientFormsCount(2); // Two forms for joined
    } else if (event.target.value === "grouped") {
      setClientFormsCount(1); // One form for grouped
    } else {
      setClientFormsCount(1); // One form for single
    }
  };

  const addClientForm = () => {
    setClientFormsCount((prev) => prev + 1); // Increment the count for additional forms
  };

  const removeClientForm = () => {
    if (clientFormsCount > 1) {
      setClientFormsCount((prev) => prev - 1); // Decrement the count to remove a form
    }
  };

  const filterUsers = (value) => {
    return users?.map((user) => ({ value: user._id, label: user.name }));
  };

  const modifiedDevelopers = useMemo(() => {
    return developers?.map((dev) => ({
      value: dev._id,
      label: dev.name,
    }));
  }, [developers]);

  const handleOtherDocs = (urls) => {
    // Update the first object in the otherDocs array by appending URLs to its 'images' array
    setOtherDocs((prevDocs) => {
      const updatedDocs = [...prevDocs]; // Make a shallow copy of the previous state
      updatedDocs[0].images = [...updatedDocs[0].images, ...urls]; // Add the new URLs to the images array
      return updatedDocs; // Return the updated state
    });
  };

  const handlePaymentProf = (urls) => {
    // Update the first object in the otherDocs array by appending URLs to its 'images' array
    setImageFields((prevDocs) => {
      const paymentProf = [...prevDocs]; // Make a shallow copy of the previous state
      paymentProf[0].images = [...paymentProf[0].images, ...urls]; // Add the new URLs to the images array
      return paymentProf; // Return the updated state
    });
  };

  const handleClientInfoChange = (index, field, value) => {
    // Make sure the clientInfo[index] exists before updating it
    const updatedClientInfo = [...clientInfo];

    // Initialize the client info object if it doesn't exist
    if (!updatedClientInfo[index]) {
      updatedClientInfo[index] = {};
    }

    // Update the client info field at the correct index
    updatedClientInfo[index][field] = value;

    // Set the updated client info to the state
    setClientInfo(updatedClientInfo);
  };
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
              <Box sx={{ color: "red" }}>{errors.relationshipManager}</Box>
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
              type="text"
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
              // type="string"
              fullWidth
              size="small"
              type="number"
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
              label="Total Price"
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
              type="text"
            />
            {errors.paymentPlan && touched.paymentPlan ? (
              <Box sx={{ color: "red" }}>{errors.paymentPlan}</Box>
            ) : null}
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <BasicSelect
              value={values.category}
              name={"category"}
              label={"Select Category"}
              size="small"
              handleChange={(e) => {
                setFieldValue("category", "");
                handleChange(e);
              }}
              items={bookingCategory}
            />
            {errors.category && touched.category ? (
              <Box sx={{ color: "red" }}>{errors.category}</Box>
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
              type="text"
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
                value={values.netCommission}
                onBlur={handleBlur}
                fullWidth
                InputProps={{
                  readOnly: true,
                }}
                size="small"
              />
            </Grid>
          )}
          <Grid item xs={12} sm={6} md={4}>
            <DatePicker
              value={values.date}
              onChange={(newValue) => setFieldValue("date", newValue)}
              label={"Booking Date"}
              sx={{ width: "100%" }}
              format="DD/MM/YYYY"
              slotProps={{
                field: {
                  size: "small",
                },
              }}
            />
          </Grid>

          <Grid item xs={12}>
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
              onClick={() => addImageField(imageFields, setImageFields, 9)}
            >
              Add More
            </Button>
          </Grid>

          {/* payment mutlpile */}
          {imageFields.map((field, index) => (
            <Grid key={index} item xs={12} sm={6} md={4}>
              {/* <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>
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
              /> */}
              <FileUpload
                label="Payment Proof"
                acceptedFormats=".png, .jpg, .jpeg, .pdf"
                onChange={(data) => handlePaymentProf(data.urls)}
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
              Ownership
            </Box>
            <RadioGroup
              row
              name="ownership"
              defaultValue="single"
              sx={{ display: "flex", gap: 6, mt: "1rem" }}
              value={ownershipType}
              onChange={handleOwnershipChange}
            >
              <FormControlLabel
                value="single"
                control={<Radio />}
                label="Single"
              />
              <FormControlLabel
                value="joined"
                control={<Radio />}
                label="Joined"
              />
              <FormControlLabel
                value="grouped"
                control={<Radio />}
                label="Grouped"
              />
            </RadioGroup>
          </Grid>

          {/* files */}

          {/* {[...Array(clientFormsCount)].map((_, index) => (
            <>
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
                  {`Client Information ${index + 1}`}
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>
                  Client Name
                </Box>
                <TextField
                  placeholder="Client Name"
                  name={`clientName${index + 1}`}
                  value={values[`clientName${index + 1}`] || ""}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  fullWidth
                  size="small"
                />

                {errors[`clientName${index + 1}`] &&
                touched[`clientName${index + 1}`] ? (
                  <Box sx={{ color: "red" }}>
                    {errors[`clientName${index + 1}`]}
                  </Box>
                ) : null}
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>
                  Client Email
                </Box>
                <TextField
                  placeholder="Client Email"
                  name={`clientEmail${index + 1}`}
                  value={values[`clientEmail${index + 1}`] || ""}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  fullWidth
                  size="small"
                />

                {errors[`clientEmail${index + 1}`] &&
                touched[`clientEmail${index + 1}`] ? (
                  <Box sx={{ color: "red" }}>
                    {errors[`clientEmail${index + 1}`]}
                  </Box>
                ) : null}
              </Grid>
              <Grid item sx={{ display: { xs: "none", md: "block" } }}></Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>
                  Mobile Number
                </Box>
                <TextField
                  placeholder="Mobile Number"
                  name={`clientMobile${index + 1}`}
                  value={values[`clientMobile${index + 1}`] || ""}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  fullWidth
                  size="small"
                />

                {errors[`clientMobile${index + 1}`] &&
                touched[`clientMobile${index + 1}`] ? (
                  <Box sx={{ color: "red" }}>
                    {errors[`clientMobile${index + 1}`]}
                  </Box>
                ) : null}
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>
                  Passport Number
                </Box>
                <TextField
                  placeholder="Passport Number"
                  name={`passportNumber${index + 1}`} // Unique name for each client
                  value={values[`passportNumber${index + 1}`] || ""}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  fullWidth
                  size="small"
                />

                {errors[`passportNumber${index + 1}`] &&
                touched[`passportNumber${index + 1}`] ? (
                  <Box sx={{ color: "red" }}>
                    {errors[`passportNumber${index + 1}`]}
                  </Box>
                ) : null}
              </Grid>
              <Grid item sx={{ display: { xs: "none", md: "block" } }}></Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>
                  Date Of Birth
                </Box>
                <DatePicker
                  value={values[`dateOfBirth${index + 1}`] || null}
                  onChange={(newValue) =>
                    setFieldValue(`dateOfBirth${index + 1}`, newValue)
                  }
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
              <Grid item xs={12} sm={8}>
                <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>Address</Box>
                <TextField
                  multiline
                  rows={2}
                  placeholder="Address"
                  name={`address${index + 1}`}
                  value={values[`address${index + 1}`] || ""}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  fullWidth
                  size="small"
                />

                {errors[`address${index + 1}`] &&
                touched[`address${index + 1}`] ? (
                  <Box sx={{ color: "red" }}>
                    {errors[`address${index + 1}`]}
                  </Box>
                ) : null}
              </Grid>

              <Grid item sx={{ display: { xs: "none", md: "block" } }}></Grid>

              <Grid item xs={12} sm={6} md={4}>
                <FileUpload
                  label="Passport 1"
                  acceptedFormats=".png, .jpg, .jpeg, .pdf"
                  onChange={(data) =>
                    handleClientInfoChange(index, "setPassport", data.urls)
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <FileUpload
                  label="Passport 2"
                  acceptedFormats=".png, .jpg, .jpeg, .pdf"
                  onChange={(data) =>
                    handleClientInfoChange(index, "setPassport2", data.urls)
                  }
                />
              </Grid>

              <Grid item sx={{ display: { xs: "none", md: "block" } }}></Grid>

              <Grid item xs={12} sm={6} md={4}>
                <FileUpload
                  label="Emirates ID 1"
                  acceptedFormats=".png, .jpg, .jpeg, .pdf"
                  onChange={(data) =>
                    handleClientInfoChange(index, "setEmiratesID", data.urls)
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <FileUpload
                  label="Emirates ID 2"
                  acceptedFormats=".png, .jpg, .jpeg, .pdf"
                  onChange={(data) =>
                    handleClientInfoChange(index, "setEmiratesID2", data.urls)
                  }
                />
              </Grid>

              <Grid item sx={{ display: { xs: "none", md: "block" } }}></Grid>

              <Grid item xs={12} sm={6} md={4}>
                <FileUpload
                  label="Visa 1"
                  acceptedFormats=".png, .jpg, .jpeg, .pdf"
                  onChange={(data) =>
                    handleClientInfoChange(index, "visa", data.urls)
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <FileUpload
                  label="Visa 2"
                  acceptedFormats=".png, .jpg, .jpeg, .pdf"
                  onChange={(data) =>
                    handleClientInfoChange(index, "visa2", data.urls)
                  }
                />
              </Grid>
              <Grid item sx={{ display: { xs: "none", md: "block" } }}></Grid>
            </>
          ))} */}
          {[...Array(clientFormsCount)].map((_, index) => (
            <>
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
                  {`Client Information ${index + 1}`}
                </Box>
              </Grid>

              {/* Client Name */}
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>
                  Client Name
                </Box>
                <TextField
                  placeholder="Client Name"
                  value={clientInfo[index]?.clientName || ""}
                  onChange={(e) =>
                    handleClientInfoChange(index, "clientName", e.target.value)
                  }
                  onBlur={handleBlur}
                  fullWidth
                  size="small"
                />
                {errors[`clientName${index + 1}`] &&
                  touched[`clientName${index + 1}`] && (
                    <Box sx={{ color: "red" }}>
                      {errors[`clientName${index + 1}`]}
                    </Box>
                  )}
              </Grid>

              {/* Client Email */}
              <Grid item xs={12} sm={6} md={4}>
                <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>
                  Client Email
                </Box>
                <TextField
                  placeholder="Client Email"
                  value={clientInfo[index]?.clientEmail || ""}
                  onChange={(e) =>
                    handleClientInfoChange(index, "clientEmail", e.target.value)
                  }
                  onBlur={handleBlur}
                  fullWidth
                  size="small"
                />
                {errors[`clientEmail${index + 1}`] &&
                  touched[`clientEmail${index + 1}`] && (
                    <Box sx={{ color: "red" }}>
                      {errors[`clientEmail${index + 1}`]}
                    </Box>
                  )}
              </Grid>

              <Grid item xs={12} sm={6} md={4}>
                <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>
                  Mobile Number
                </Box>
                <TextField
                  placeholder="Client Email"
                  value={clientInfo[index]?.clientMobile || ""}
                  onChange={(e) =>
                    handleClientInfoChange(
                      index,
                      "clientMobile",
                      e.target.value
                    )
                  }
                  onBlur={handleBlur}
                  fullWidth
                  size="small"
                />
                {errors[`clientMobile${index + 1}`] &&
                  touched[`clientMobile${index + 1}`] && (
                    <Box sx={{ color: "red" }}>
                      {errors[`clientMobile${index + 1}`]}
                    </Box>
                  )}
              </Grid>

              <Grid item xs={12} sm={6} md={4}>
                <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>
                  Passport Number
                </Box>
                <TextField
                  placeholder="Passport Number"
                  value={clientInfo[index]?.passportNumber || ""}
                  onChange={(e) =>
                    handleClientInfoChange(
                      index,
                      "passportNumber",
                      e.target.value
                    )
                  }
                  onBlur={handleBlur}
                  fullWidth
                  size="small"
                />
                {errors[`passportNumber${index + 1}`] &&
                  touched[`passportNumber${index + 1}`] && (
                    <Box sx={{ color: "red" }}>
                      {errors[`passportNumber${index + 1}`]}
                    </Box>
                  )}
              </Grid>

              <Grid item xs={12} sm={6} md={4}>
                <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>
                  Date Of Birth
                </Box>
                <DatePicker
                  value={clientInfo[index]?.dateOfBirth || null} // Bind to the client's dateOfBirth
                  onChange={
                    (newValue) =>
                      handleClientInfoChange(index, "dateOfBirth", newValue) // Update the dateOfBirth field
                  }
                  sx={{ width: "100%" }}
                  format="DD/MM/YYYY"
                  slotProps={{
                    field: {
                      size: "small",
                    },
                  }}
                />
              </Grid>

              {/* <Grid item xs={12} sm={6} md={4}>
                <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>Address</Box>
                <TextField
                  placeholder="Address"
                  value={clientInfo[index]?.address || ""}
                  onChange={(e) =>
                    handleClientInfoChange(index, "address", e.target.value)
                  }
                  onBlur={handleBlur}
                  fullWidth
                  size="small"
                />
                {errors[`address${index + 1}`] &&
                  touched[`address${index + 1}`] && (
                    <Box sx={{ color: "red" }}>
                      {errors[`address${index + 1}`]}
                    </Box>
                  )}
              </Grid> */}

              {/* Passport Upload */}
              <Grid item xs={12} sm={6} md={4}>
                <FileUpload
                  label="Passport 1"
                  acceptedFormats=".png, .jpg, .jpeg, .pdf"
                  onChange={(data) =>
                    handleClientInfoChange(index, "passport", data.urls[0])
                  }
                />
              </Grid>

              <Grid item xs={12} sm={6} md={4}>
                <FileUpload
                  label="Passport 2"
                  acceptedFormats=".png, .jpg, .jpeg, .pdf"
                  onChange={(data) =>
                    handleClientInfoChange(index, "passport2", data.urls[0])
                  }
                />
              </Grid>

              <Grid item xs={12} sm={6} md={4}>
                <FileUpload
                  label="Emirates ID 1"
                  acceptedFormats=".png, .jpg, .jpeg, .pdf"
                  onChange={(data) =>
                    handleClientInfoChange(index, "emiratesID", data.urls[0])
                  }
                />
              </Grid>

              <Grid item xs={12} sm={6} md={4}>
                <FileUpload
                  label="Emirates ID 2"
                  acceptedFormats=".png, .jpg, .jpeg, .pdf"
                  onChange={(data) =>
                    handleClientInfoChange(index, "emiratesID2", data.urls[0])
                  }
                />
              </Grid>

              <Grid item xs={12} sm={6} md={4}>
                <FileUpload
                  label="Visa 1"
                  acceptedFormats=".png, .jpg, .jpeg, .pdf"
                  onChange={(data) =>
                    handleClientInfoChange(index, "visa", data.urls[0])
                  }
                />
              </Grid>

              <Grid item xs={12} sm={6} md={4}>
                <FileUpload
                  label="Visa 2"
                  acceptedFormats=".png, .jpg, .jpeg, .pdf"
                  onChange={(data) =>
                    handleClientInfoChange(index, "visa2", data.urls[0])
                  }
                />
              </Grid>

              <Grid item xs={12} sm={6} md={4}>
                <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>Address</Box>
                <TextField
                  placeholder="Address"
                  value={clientInfo[index]?.address || ""}
                  onChange={(e) =>
                    handleClientInfoChange(index, "address", e.target.value)
                  }
                  onBlur={handleBlur}
                  fullWidth
                  size="small"
                  rows={4}
                  multiline
                />
                {errors[`address${index + 1}`] &&
                  touched[`address${index + 1}`] && (
                    <Box sx={{ color: "red" }}>
                      {errors[`address${index + 1}`]}
                    </Box>
                  )}
              </Grid>
              {clientFormsCount > 1 && (
                <Grid item xs={12} sm={6} md={4}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      fontSize: 18,
                      mb: 1,
                      fontWeight: 500,
                    }}
                  >
                    <span>Primary</span>
                    <Checkbox
                      checked={clientInfo[index]?.primary || false} // Bind checkbox to 'primary'
                      onChange={(e) =>
                        handleClientInfoChange(
                          index,
                          "primary",
                          e.target.checked
                        )
                      } // Update 'primary' value
                      sx={{ ml: 2 }} // Add left margin to separate label from checkbox
                    />
                  </Box>
                </Grid>
              )}

              {/* Repeat for other File Uploads like Passport 2, Emirates ID, etc. */}
              {/* Add similar fields for passport2, emiratesID, etc. */}
            </>
          ))}

          {ownershipType === "grouped" && (
            <Grid item xs={12}>
              <Button variant="contained" onClick={addClientForm}>
                Add More
              </Button>
              {clientFormsCount > 1 && (
                <Button
                  variant="outlined"
                  color="error"
                  onClick={removeClientForm}
                  style={{ marginLeft: "1.5rem" }}
                >
                  Delete
                </Button>
              )}
            </Grid>
          )}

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
              <FileUpload
                label="Other Doc"
                acceptedFormats=".png, .jpg, .jpeg, .pdf"
                onChange={(data) => handleOtherDocs(data.urls)}
              />
            </Grid>
          ))}

          <Grid item xs={12} sm={6} md={4}>
            {/* <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>
              Booking Form
            </Box>
            <TextField
              onChange={(e) => {
                setErr((err) => ({ ...err, bookingForm: "" }));
                setBookingForm(e.target.files[0]);
              }}
              type="file"
              accept="image/*,application/pdf"
              fullWidth
              size="small"
              inputProps={{ multiple: true }}
            />
            {err.bookingForm ? (
              <Box sx={{ color: "red" }}>{err.bookingForm}</Box>
            ) : null} */}
            <FileUpload
              label="Booking Form"
              acceptedFormats=".png, .jpg, .jpeg, .pdf"
              onChange={(data) => setBookingForm(data.urls)}
            />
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

          {/* {values.inputStatus === "executed" &&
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
            )} */}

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
                  setAgentCounts((state) => [...state, agentCounts.length + 1]);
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
                        setFieldValue(`agents[${index}]._id`, e.target.value);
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
                          values.netCommission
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
                          values.netCommission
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
              onClick={handleSubmit}
            >
              Submit
            </LoadButton>
          </Grid>
        </Grid>
        {/* <FileUpload
          label="Passport Documents"
          acceptedFormats=".png, .jpg, .jpeg, .pdf"
          onChange={(data) => setVisa(data.urls)}
        /> */}
      </Box>
    </>
  );
};

export default AddBooking;
