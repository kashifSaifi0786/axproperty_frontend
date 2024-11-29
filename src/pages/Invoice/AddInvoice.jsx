import {
  Box,
  Button,
  debounce,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useMemo, useState } from "react";
import BasicSelect from "../../components/BasicSelect";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Formik } from "formik";
import LoadButton from "../../components/LoadButton";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import { API_AXIOS, API_AXIOS_MULTIPART } from "../../http/interceptor";
import Apis from "../../utils/apis";
import DropDown from "../../components/DropDown";
import { toast } from "react-toastify";
import { getProjects } from "../../store/reducers/project";
import { projectsList } from "../../store/services/project";
import * as Yup from "yup";
import { useGetBookingDetailsByIdQuery } from "../../store/services/bookingDetail";
import dayjs from "dayjs";
import { DatePicker } from "@mui/x-date-pickers";

const AddInvoice = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const location = useLocation();
  const rowData = location.state?.row?._id;
  const navigate = useNavigate();
  const {
    data: booking,
    isFetching,
    refetch,
  } = useGetBookingDetailsByIdQuery(rowData);
  console.log("rowData", booking);
  const [loading, setLoading] = useState(false);
  const [values, setValues] = useState({
    projectNo: "",
    clientName: "",
    saleDate: dayjs(Date.now()),
    unitPrice: null,
    companyCommission: null,
    vatPercent: null,
    vatAmount: null,
    totalExcludedVat: null,
    totalIncludedVat: null,
    commissionRaisedDate: dayjs(Date.now()),
    commissionReceivedDate: dayjs(Date.now()),
    developer: "",
    developerCompanyName: "",
    developerTrnNumber: "",
    developerAddress: "",
    unitNumber: null,
    booking: "",
  });

  useEffect(() => {
    if (booking) {
      setValues({
        clientName: booking.clientName ? booking.clientName : "N/A",
        saleDate: dayjs(booking.date) || dayjs(Date.now()), // default to today if booking.date is invalid
        unitPrice: booking.total || null, // default to null if not provided
        companyCommission: booking.commission ? `${booking.commission}` : null,
        developer: booking.developer ? booking.developer : "N/A",
        developerCompanyName: booking.developerCompanyName || "",
        developerTrnNumber: booking.developerTrnNumber || "",
        developerAddress: booking.address || "", // Make sure this is included
        unitNumber: booking.unit || null, // default to null if not provided
        projectNo: "", // make sure projectNo is included
        vatPercent: null, // default to null if no value is available
        vatAmount: null, // default to null if no value is available
        totalExcludedVat: null, // default to null if no value is available
        totalIncludedVat: null, // default to null if no value is available
        commissionRaisedDate: dayjs(Date.now()), // default to today if no commission date
        commissionReceivedDate: dayjs(Date.now()), // default to today if no received date
        booking: booking?._id || "", // make sure this is included
      });
    }
  }, [booking]);

  return (
    <>
      <Typography
        sx={{ fontSize: "30px", fontWeight: "800", lineHeight: "39.84px" }}
      >
        Invoices
      </Typography>
      <Breadcrumbs />
      <Box
        sx={{
          p: "2.8rem",
          marginTop: "1rem",
          border: "1px solid",
          borderColor: "custom.main",
          borderRadius: 2,
          bgcolor: "#FCFAFA",
          "@media(max-width: 600px)": {
            p: "18px",
          },
        }}
      >
        <Formik
          initialValues={values}
          enableReinitialize
          validationSchema={validationSchema}
          onSubmit={async (values) => {
            let sendData = {
              ...values,
            };
            const formData = new FormData();
            formData.append("data", JSON.stringify(sendData));
            console.log("valuesend", sendData);
            setLoading(true);
            try {
              // if (id) {
              // }
              //  else {
              const { data } = await API_AXIOS_MULTIPART.post(
                Apis.invoiceCreate,
                formData
              );
              console.log("resInvoice", data);
              toast.success("Invoice created successfully");
              // }
              // dispatch(getProjects());
              // dispatch(projectsList.util.invalidateTags(["Projects"]));
              navigate("/invoice");
            } catch (err) {
              toast.error(err?.response?.data || err);
            }
            setLoading(false);
          }}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            setFieldValue,
            handleSubmit,
          }) => (
            <form onSubmit={handleSubmit}>
              <Grid container rowSpacing={6} columnSpacing={4}>
                <Grid item xs={12} sx={{ fontSize: "1.5rem", fontWeight: 700 }}>
                  Invoice Information
                </Grid>

                {/* First row with 2 fields */}
                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Enter Project No"
                    name="projectNo" // Changed from projectName to projectNo
                    value={values.projectNo}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.projectNo && touched.projectNo ? (
                    <Box sx={{ color: "red" }}>{errors.projectNo}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Unit Number"
                    name="unitNumber"
                    value={values.unitNumber}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                    disabled
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                  {errors.unitNumber && touched.unitNumber ? (
                    <Box sx={{ color: "red" }}>{errors.unitNumber}</Box>
                  ) : null}
                </Grid>

                {/* Second row with 3 fields */}
                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Select Developer Name"
                    name="developer" // Changed from formId to developerName
                    value={values.developer}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                    disabled
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                  {errors.developer && touched.developer ? (
                    <Box sx={{ color: "red" }}>{errors.developer}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Client Name"
                    name="clientName" // Changed from formId to clientName
                    value={values.clientName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                    disabled
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                  {errors.clientName && touched.clientName ? (
                    <Box sx={{ color: "red" }}>{errors.clientName}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <DatePicker
                    label={"Sale Date"}
                    value={values.saleDate}
                    name="saleDate"
                    a
                    onChange={(newValue) => setFieldValue("saleDate", newValue)}
                    sx={{ width: "100%" }}
                    format="DD/MM/YYYY"
                    slotProps={{
                      field: {
                        size: "small",
                      },
                    }}
                    disabled
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                  {errors.saleDate && touched.saleDate ? (
                    <Box sx={{ color: "red" }}>{errors.saleDate}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Unit Price"
                    name="unitPrice" // Changed from formId to unitPrice
                    value={values.unitPrice}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                    disabled
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                  {errors.unitPrice && touched.unitPrice ? (
                    <Box sx={{ color: "red" }}>{errors.unitPrice}</Box>
                  ) : null}
                </Grid>

                {/* <Grid item xs={12} sm={4}>
                  <TextField
                    label="Company Commission"
                    name="companyCommission" // Changed from formId to companyCommission
                    value={values.companyCommission}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                    variant="standard"
                    disabled
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                  {errors.companyCommission && touched.companyCommission ? (
                    <Box sx={{ color: "red" }}>{errors.companyCommission}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    label="VAT Percent"
                    name="vatPercent" // Changed from formId to vatPercent
                    value={values.vatPercent}
                    onChange={handleChange}
                    // onChange={(e) => {
                    //   handleChange(e);
                    //   const vatPercent = parseFloat(e.target.value) || 0;
                    //   const expenseAmount =
                    //     parseFloat(values.expenseAmount) || 0;
                    //   const amountVAT = (expenseAmount * vatPercent) / 100;
                    //   setFieldValue("vatAmount", amountVAT.toFixed(2));

                    //   // Calculate Amount Excluded VAT (Expense Amount - VAT Amount)
                    //   const excludeVAT = expenseAmount - amountVAT;
                    //   setFieldValue("amountExcludedVat", excludeVAT.toFixed(2));
                    // }}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.vatPercent && touched.vatPercent ? (
                    <Box sx={{ color: "red" }}>{errors.vatPercent}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    label="VAT Amount"
                    name="vatAmount" // Changed from formId to vatAmount
                    value={values.vatAmount}
                    onChange={handleChange}
                    // onChange={(e) => {
                    //   handleChange(e);
                    //   const vatAmount = parseFloat(e.target.value) || 0;
                    //   const vatPercent = parseFloat(values.vatPercent) || 0;
                    //   const amountVAT = (vatAmount * vatPercent) / 100;
                    //   setFieldValue("vatAmount", amountVAT.toFixed(2));
                    //   const excludeVAT = vatAmount - amountVAT;
                    //   setFieldValue("amountExcludedVat", excludeVAT.toFixed(2));
                    // }}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                    variant="standard"
                  />
                  {errors.vatAmount && touched.vatAmount ? (
                    <Box sx={{ color: "red" }}>{errors.vatAmount}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Total(AED) Excluded VAT"
                    name="totalExcludedVat" // Changed from formId to totalExcludedVat
                    value={values.totalExcludedVat}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                    variant="standard"
                  />
                  {errors.totalExcludedVat && touched.totalExcludedVat ? (
                    <Box sx={{ color: "red" }}>{errors.totalExcludedVat}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Total(AED) Included VAT"
                    name="totalIncludedVat" // Changed from formId to totalIncludedVat
                    value={values.totalIncludedVat}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                    variant="standard"
                  />
                  {errors.totalIncludedVat && touched.totalIncludedVat ? (
                    <Box sx={{ color: "red" }}>{errors.totalIncludedVat}</Box>
                  ) : null}
                </Grid> */}
                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Company Commission"
                    name="companyCommission"
                    value={values.companyCommission}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                    variant="standard"
                    disabled
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                  {errors.companyCommission && touched.companyCommission ? (
                    <Box sx={{ color: "red" }}>{errors.companyCommission}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    label="VAT Percent"
                    name="vatPercent"
                    value={values.vatPercent}
                    onChange={(e) => {
                      handleChange(e);
                      const vatPercent = parseFloat(e.target.value) || 0;
                      const companyCommission =
                        parseFloat(values.companyCommission) || 0;

                      // Calculate VAT Amount using the formula
                      const vatAmount = (companyCommission * vatPercent) / 100;
                      setFieldValue("vatAmount", vatAmount.toFixed(2));

                      // Calculate Total Excluded VAT
                      const totalExcludedVat = companyCommission;
                      setFieldValue(
                        "totalExcludedVat",
                        totalExcludedVat.toFixed(2)
                      );

                      // Calculate Total Included VAT
                      const totalIncludedVat = totalExcludedVat + vatAmount;
                      setFieldValue(
                        "totalIncludedVat",
                        totalIncludedVat.toFixed(2)
                      );
                    }}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.vatPercent && touched.vatPercent ? (
                    <Box sx={{ color: "red" }}>{errors.vatPercent}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    label="VAT Amount"
                    name="vatAmount"
                    value={values.vatAmount}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                    variant="standard"
                    disabled
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                  {errors.vatAmount && touched.vatAmount ? (
                    <Box sx={{ color: "red" }}>{errors.vatAmount}</Box>
                  ) : null}
                </Grid>

                {/* Third row with 3 fields */}
                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Total(AED) Excluded VAT"
                    name="totalExcludedVat"
                    value={values.totalExcludedVat}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                    variant="standard"
                    disabled
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                  {errors.totalExcludedVat && touched.totalExcludedVat ? (
                    <Box sx={{ color: "red" }}>{errors.totalExcludedVat}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Total(AED) Included VAT"
                    name="totalIncludedVat"
                    value={values.totalIncludedVat}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                    variant="standard"
                    disabled
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                  {errors.totalIncludedVat && touched.totalIncludedVat ? (
                    <Box sx={{ color: "red" }}>{errors.totalIncludedVat}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <DatePicker
                    label={"Enter Expense Date"}
                    value={values.commissionRaisedDate}
                    name="commissionRaisedDate"
                    a
                    onChange={(newValue) =>
                      setFieldValue("commissionRaisedDate", newValue)
                    }
                    sx={{ width: "100%" }}
                    format="DD/MM/YYYY"
                    slotProps={{
                      field: {
                        size: "small",
                      },
                    }}
                  />
                  {errors.commissionRaisedDate &&
                  touched.commissionRaisedDate ? (
                    <Box sx={{ color: "red" }}>
                      {errors.commissionRaisedDate}
                    </Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <DatePicker
                    label={"Enter Expense Date"}
                    value={values.commissionReceivedDate}
                    name="commissionReceivedDate"
                    a
                    onChange={(newValue) =>
                      setFieldValue("commissionReceivedDate", newValue)
                    }
                    sx={{ width: "100%" }}
                    format="DD/MM/YYYY"
                    slotProps={{
                      field: {
                        size: "small",
                      },
                    }}
                  />

                  {errors.commissionReceivedDate &&
                  touched.commissionReceivedDate ? (
                    <Box sx={{ color: "red" }}>
                      {errors.commissionReceivedDate}
                    </Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Developer Company Name"
                    name="developerCompanyName" // Changed from formId to developerCompanyName
                    value={values.developerCompanyName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.developerCompanyName &&
                  touched.developerCompanyName ? (
                    <Box sx={{ color: "red" }}>
                      {errors.developerCompanyName}
                    </Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Developer TRN #"
                    name="developerTrnNumber" // Changed from formId to developerTrnNumber
                    value={values.developerTrnNumber}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.developerTrnNumber && touched.developerTrnNumber ? (
                    <Box sx={{ color: "red" }}>{errors.developerTrnNumber}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Developer Address"
                    name="developerAddress" // Changed from formId to developerAddress
                    value={values.developerAddress}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.developerAddress && touched.developerAddress ? (
                    <Box sx={{ color: "red" }}>{errors.developerAddress}</Box>
                  ) : null}
                </Grid>

                {/* <Grid item xs={12} sm={4}>
                  <TextField
                    label="Invoice Status"
                    name="invoiceStatus" // Changed from formId to invoiceStatus
                    value={values.invoiceStatus}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                    disabled
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                  {errors.invoiceStatus && touched.invoiceStatus ? (
                    <Box sx={{ color: "red" }}>{errors.invoiceStatus}</Box>
                  ) : null}
                </Grid> */}

                {/* <Grid item xs={12} sm={4}>
                  <TextField
                    label="Payment Mode"
                    name="paymentMode" // Changed from formId to paymentMode
                    value={values.paymentMode}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                    disabled
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                  {errors.paymentMode && touched.paymentMode ? (
                    <Box sx={{ color: "red" }}>{errors.paymentMode}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Received By"
                    name="receivedBy" // Changed from formId to receivedBy
                    value={values.receivedBy}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.receivedBy && touched.receivedBy ? (
                    <Box sx={{ color: "red" }}>{errors.receivedBy}</Box>
                  ) : null}
                </Grid>

                {/* Fourth row with 3 fields
                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Receipt #"
                    name="receiptNumber" // Changed from formId to receiptNumber
                    value={values.receiptNumber}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.receiptNumber && touched.receiptNumber ? (
                    <Box sx={{ color: "red" }}>{errors.receiptNumber}</Box>
                  ) : null}
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField
                    label="Receipt Date"
                    name="receiptDate" // Changed from formId to receiptDate
                    value={values.receiptDate}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                  />
                  {errors.receiptDate && touched.receiptDate ? (
                    <Box sx={{ color: "red" }}>{errors.receiptDate}</Box>
                  ) : null}
                </Grid> */}

                {/* Submit Button */}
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

export default AddInvoice;

const validationSchema = Yup.object().shape({
  // Invoice Information
  // projectNo: Yup.string().required("Project Number is required"),
  // unitNumber: Yup.string().required("Unit Number is required"),
  // developerName: Yup.string().required("Developer Name is required"),
  // clientName: Yup.string().required("Client Name is required"),
  // saleDate: Yup.string().required("Sale Date is required"),
  // unitPrice: Yup.number()
  //   .required("Unit Price is required")
  //   .positive("Unit Price must be a positive number")
  //   .nullable(),
  // companyCommission: Yup.number()
  //   .required("Company Commission is required")
  //   .positive("Company Commission must be a positive number")
  //   .nullable(),
  // vatAmount: Yup.number()
  //   .required("VAT Amount is required")
  //   .positive("VAT Amount must be a positive number")
  //   .nullable(),
  // totalExcludedVat: Yup.number()
  //   .required("Total Excluded VAT is required")
  //   .positive("Total Excluded VAT must be a positive number")
  //   .nullable(),
  // totalIncludedVat: Yup.number()
  //   .required("Total Included VAT is required")
  //   .positive("Total Included VAT must be a positive number")
  //   .nullable(),
  // commissionRaisedDate: Yup.string().required(
  //   "Commission Raised Date is required"
  // ),
  // developerCompanyName: Yup.string().required(
  //   "Developer Company Name is required"
  // ),
  // developerTrnNumber: Yup.string().required("Developer TRN # is required"),
  // developerAddress: Yup.string().required("Developer Address is required"),
  // invoiceStatus: Yup.string().required("Invoice Status is required"),
  // paymentMode: Yup.string().required("Payment Mode is required"),
  // receivedBy: Yup.string().required("Received By is required"),
  // receiptNumber: Yup.string().required("Receipt # is required"),
  // receiptDate: Yup.string().required("Receipt Date is required"),
});
