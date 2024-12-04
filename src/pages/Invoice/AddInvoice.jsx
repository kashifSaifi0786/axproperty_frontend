import { Box, Grid, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { Formik } from "formik";
import LoadButton from "../../components/LoadButton";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import { API_AXIOS, API_AXIOS_MULTIPART } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";
import * as Yup from "yup";
import { useGetBookingDetailsByIdQuery } from "../../store/services/bookingDetail";
import dayjs from "dayjs";
import { DatePicker } from "@mui/x-date-pickers";
import { useGetInvoiceDetailsByIdQuery } from "../../store/services/invoiceDetails";
import BasicSelect from "../../components/BasicSelect";

const AddInvoice = () => {
  const [searchParams] = useSearchParams();
  const updateId = searchParams.get("uid");
  const location = useLocation();
  const rowData = location.state?.row?._id;
  const navigate = useNavigate();
  const {
    data: booking,
    isFetching,
    refetch,
  } = useGetBookingDetailsByIdQuery(rowData, { skip: !rowData });
  const { data: invoiceList } = useGetInvoiceDetailsByIdQuery(updateId, {
    skip: !updateId,
  });

  const getDeveloperObj = (data) => {
    return data?.developer
      ? [
          {
            value: data.developer._id,
            label: data.developer.name,
          },
        ]
      : [];
  };

  const developerObj = booking?.developer
    ? getDeveloperObj(booking)
    : invoiceList?.data?.developer
    ? getDeveloperObj(invoiceList.data)
    : [];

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

  const setDataValues = (data) => {
    return {
      clientName: data?.clientName || "N/A",
      saleDate: dayjs(data?.saleDate || Date.now()),
      unitPrice: data?.unitPrice || data?.total || null,
      companyCommission:
        data?.companyCommission || data?.commission
          ? `${data?.companyCommission || data?.commission}`
          : null,
      developer: data?.developer?._id || "N/A",
      developerCompanyName: data?.developerCompanyName || "",
      developerTrnNumber: data?.developerTrnNumber || "",
      developerAddress: data?.developerAddress || "",
      unitNumber: data?.unitNumber || data?.unit || null,
      projectNo: data?.projectNo || null,
      vatPercent: data?.vatPercent || null,
      vatAmount: data?.vatAmount || null,
      totalExcludedVat: data?.totalExcludedVat || null,
      totalIncludedVat: data?.totalIncludedVat || null,
      commissionRaisedDate: dayjs(data?.commissionRaisedDate || Date.now()),
      commissionReceivedDate: dayjs(data?.commissionReceivedDate || Date.now()),
      booking: data?._id || "",
    };
  };

  useEffect(() => {
    if (booking) {
      setValues(setDataValues(booking));
    } else if (invoiceList) {
      setValues(setDataValues(invoiceList.data));
    }
  }, [booking, invoiceList]);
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
          a
          onSubmit={async (values) => {
            let sendData = {
              ...values,
              // developer: values?.developer?._id,
            };
            console.log("sendData", sendData);
            const formData = new FormData();
            formData.append("data", JSON.stringify(sendData));
            setLoading(true);
            try {
              if (updateId) {
                const { data } = await API_AXIOS.put(
                  `${Apis.invoiceUpdateById}/${updateId}`,
                  sendData
                );
                toast.success("Invoice updated successfully");
              } else {
                const { data } = await API_AXIOS.post(
                  Apis.invoiceCreate,
                  sendData
                );
                toast.success("Invoice created successfully");
              }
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
                    name="projectNo"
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
                </Grid>

                {/* Second row with 3 fields */}
                <Grid item xs={12} sm={4}>
                  <BasicSelect
                    label="Select Developer"
                    name="developer"
                    value={values.developer}
                    handleChange={handleChange}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                    items={developerObj}
                    disabled
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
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
                </Grid>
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

                      const vatAmount = (companyCommission * vatPercent) / 100;
                      setFieldValue("vatAmount", vatAmount.toFixed(2));

                      const totalExcludedVat = companyCommission;
                      setFieldValue(
                        "totalExcludedVat",
                        totalExcludedVat.toFixed(2)
                      );

                      const totalIncludedVat = totalExcludedVat + vatAmount;
                      setFieldValue(
                        "totalIncludedVat",
                        totalIncludedVat.toFixed(2)
                      );
                    }}
                    onBlur={handleBlur}
                    fullWidth
                    size="small"
                    InputLabelProps={{
                      shrink: true,
                    }}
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
                </Grid>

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
                </Grid>

                <Grid item xs={12} sm={4}>
                  <DatePicker
                    label={"Commission Raised Date"}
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
                </Grid>

                <Grid item xs={12} sm={4}>
                  <DatePicker
                    label={"Commission Received Date"}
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
  projectNo: Yup.string().required("Project Number is required"),
  // vatPercent: Yup.number()
  //   .required("VAT % is required")
  //   .max(100, "VAT % cannot exceed 100"),
  developerCompanyName: Yup.string().required(
    "Developer Company Name is required"
  ),
  developerTrnNumber: Yup.string().required("Developer TRN # is required"),
  developerAddress: Yup.string().required("Developer Address is required"),
});
