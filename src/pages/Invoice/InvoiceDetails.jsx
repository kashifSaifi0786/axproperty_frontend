import {
  Box,
  Button,
  CircularProgress,
  debounce,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState, useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import { useGetInvoiceDetailsByIdQuery } from "../../store/services/invoiceDetails";
import { useFormik } from "formik";
import * as Yup from "yup";
import { DatePicker } from "@mui/x-date-pickers";
import { formatDate } from "../../utils/commonMethods";
import { API_AXIOS, API_AXIOS_MULTIPART } from "../../http/interceptor";
import Apis from "../../utils/apis";
import DropDown from "../../components/DropDown";
import { toast } from "react-toastify";
import LoadButton from "../../components/LoadButton";

const InvoiceDetails = () => {
  const { id } = useParams();
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [hasMore, setHasMore] = useState(true);
  const [inputValue, setInputValue] = React.useState("");
  const [loading, setLoading] = useState(false);
  const [submitLoading, setsubmitLoading] = useState(false);
  const [receiptFields, setReceiptFields] = useState([{ images: [] }]);
  const [receiptCheque, setReceiptCheque] = useState([{ images: [] }]);
  const { data: invoiceList, refetch } = useGetInvoiceDetailsByIdQuery(id);

  const [openModal, setOpenModal] = useState(false);

  const handleOpenModal = () => {
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  const getUsers = async () => {
    if (!hasMore) return;
    setLoading(true);
    try {
      const { data } = await API_AXIOS.get(`${Apis.hrmsUser}`, {
        params: {
          page,
          status: "approved",
          search: inputValue,
        },
      });
      if (page === 1) {
        setRows(data.data);
      } else {
        setRows((prev) => [...prev, ...data.data]);
      }
      setHasMore(page < data.pagination.totalPage);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    getUsers();
  }, [page, inputValue]);
  const debouncedHandleInputChange = useMemo(
    () =>
      debounce((newValue) => {
        setInputValue(newValue);
        setPage(1);
        setRows([]);
        setHasMore(true);
      }, 1000),
    []
  );

  const handleInputChange = (newValue) => {
    debouncedHandleInputChange(newValue);
  };

  const handleMenuScrollToBottom = () => {
    if (hasMore && !loading) {
      setPage((prev) => prev + 1);
    }
  };

  const handleReceiptFile = (e, fields, setFields) => {
    const newImageFields = [...fields];
    const selectedFiles = Array.from(e.target.files);
    newImageFields.forEach((item, index) => {
      item.images = selectedFiles; // Store the file objects
    });
  };

  const handleReceiptCheque = (e, fields, setFields) => {
    const newImageFields = [...fields];
    const selectedFiles = Array.from(e.target.files);
    newImageFields.forEach((item, index) => {
      item.images = selectedFiles; // Store the file objects
    });
  };

  const formik = useFormik({
    initialValues: {
      paymentMode: "",
      receivedBy: "",
      receiptDate: null,
      // receiptFile: null,
    },
    enableReinitialize: true,
    validationSchema: Yup.object({
      paymentMode: Yup.string().required("Payment mode is required"),
      receivedBy: Yup.object().required("Responsible person is required"),
      receiptDate: Yup.date().required("Receipt date is required").nullable(),
    }),
    onSubmit: async (values) => {
      setsubmitLoading(false);
      let sendData = {
        ...values,
        receivedBy: formik.values?.receivedBy?._id,
      };

      const formData = new FormData();
      formData.append("data", JSON.stringify(sendData));

      receiptFields.forEach((item, index) => {
        const files = item.images;
        if (files && files.length > 0) {
          files.forEach((file) => {
            formData.append("receipt", file);
          });
        }
      });
      receiptCheque.forEach((item, index) => {
        const files = item.images;
        if (files && files.length > 0) {
          files.forEach((file) => {
            formData.append("cheque", file);
          });
        }
      });
      try {
        if (id) {
          const { data } = await API_AXIOS_MULTIPART.put(
            // Apis.invoiceReceivedById,
            `${Apis.invoiceReceivedById}/${id}`,
            formData
          );
        }
        toast.success("Expense created successfully");
        // }
        // navigate("/expense/expense-list");
      } catch (err) {
        console.error("Error sending data", err);
        toast.error(err?.response?.data || err);
      } finally {
        setsubmitLoading(false);
      }
      handleCloseModal();
    },
  });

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
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          <Box
            sx={{
              fontWeight: 900,
              fontSize: { xs: "1.5rem", sm: "1.8rem", md: "2.1rem" },
              mb: { xs: 2, md: 0 },
            }}
          >
            Invoice
          </Box>

          <Box
            sx={{
              display: "flex",
              gap: 2,
              justifyContent: { xs: "center", md: "flex-end" },
              width: "100%",
              mt: { xs: 2, md: 0 },
              flexWrap: "wrap",
            }}
          >
            <Button
              variant="contained"
              color="primary"
              sx={{ margin: "10px", minWidth: "120px" }}
            >
              Download
            </Button>
            <Button
              variant="contained"
              color="success"
              sx={{ margin: "10px", minWidth: "120px" }}
              onClick={handleOpenModal}
            >
              Received
            </Button>
          </Box>
        </Box>

        <Grid container spacing={{ xs: 2, md: 4 }}>
          <Grid item xs={12} sx={{ fontWeight: 600, fontSize: "1.3rem" }}>
            Invoice Details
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
            Client Name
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
            : <Box>{invoiceList?.data?.clientName}</Box>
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
            Developer Name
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
            : <Box>{invoiceList?.data?.developer?.name}</Box>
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
            Invoice Number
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
            : <Box>{invoiceList?.data?.invoiceNo}</Box>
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
            Sale Date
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
            : <Box>{formatDate(invoiceList?.data?.saleDate)}</Box>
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
            Unit Price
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
            : <Box>{invoiceList?.data?.unitPrice}</Box>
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
            Company Commission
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
            : <Box>{invoiceList?.data?.companyCommission}</Box>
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
            VAT %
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
            : <Box>{`${invoiceList?.data?.vatPercent}%`}</Box>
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
            VAT Amount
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
            : <Box>{invoiceList?.data?.vatAmount}</Box>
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
            VAT Amount Excluded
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
              <Box>{invoiceList?.data?.totalExcludedVat}</Box>
            </Box>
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
            VAT Amount Included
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
              <Box>{invoiceList?.data?.totalIncludedVat}</Box>
            </Box>
          </Grid>
        </Grid>

        {/* Modal for "Received" */}
        <Dialog
          open={openModal}
          onClose={handleCloseModal}
          maxWidth="xs"
          fullWidth
          sx={{
            "& .MuiDialogContent-root": {
              height: "auto",
              padding: { xs: "16px", sm: "24px" },
            },
            "& .MuiDialogActions-root": {
              padding: { xs: "8px", sm: "16px" },
            },
          }}
        >
          <DialogTitle>Invoice Received</DialogTitle>
          <DialogContent>
            <Grid container spacing={2}>
              {/* Payment Mode */}
              <Grid item xs={12}>
                <TextField
                  label="Payment Mode"
                  name="paymentMode"
                  size="small"
                  fullWidth
                  value={formik.values.paymentMode}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.paymentMode &&
                    Boolean(formik.errors.paymentMode)
                  }
                  helperText={
                    formik.touched.paymentMode && formik.errors.paymentMode
                  }
                  sx={{
                    mt: "5px",
                  }}
                />
              </Grid>

              {/* Received By */}
              <Grid item xs={12}>
                <DropDown
                  name="receivedBy"
                  value={formik.values?.receivedBy}
                  // placeholder={"Select Name"}
                  options={rows || []}
                  // handleChange={handleChange}
                  onInputChange={handleInputChange}
                  onMenuScrollToBottom={() => handleMenuScrollToBottom()}
                  isLoading={loading}
                  onChange={(v) => formik.setFieldValue("receivedBy", v)}
                  // getOptionValue={(option) => option._id}
                  getOptionLabel={(option) => option?.name}
                  width="100%"
                  isMulti={false}
                />
                {formik.errors.receivedBy && formik.touched.receivedBy ? (
                  <Box sx={{ color: "red" }}>{formik.errors.receivedBy}</Box>
                ) : null}
              </Grid>

              {/* Receipt Date */}
              <Grid item xs={12}>
                <DatePicker
                  label={"Receipt Date"}
                  value={formik.values.receiptDate}
                  onChange={(date) => formik.setFieldValue("receiptDate", date)}
                  onBlur={formik.handleBlur}
                  format="DD/MM/YYYY"
                  slotProps={{
                    field: {
                      size: "small",
                    },
                  }}
                  error={
                    formik.touched.receiptDate &&
                    Boolean(formik.errors.receiptDate)
                  }
                  helperText={
                    formik.touched.receiptDate && formik.errors.receiptDate
                  }
                  sx={{ width: "100%" }}
                />
              </Grid>

              {/* File Upload */}
              <Grid item xs={12}>
                <Typography variant="body2" align="left" gutterBottom>
                  Upload Receipt
                </Typography>
                <TextField
                  onChange={(e) => {
                    handleReceiptFile(
                      // index,
                      e,
                      receiptFields,
                      setReceiptFields
                    );
                  }}
                  type="file"
                  accept=".png, .jpg, .jpeg"
                  fullWidth
                  size="small"
                  inputProps={{ multiple: true }}
                />
              </Grid>
              <Grid item xs={12} container justifyContent="center">
                <Typography variant="body2" align="center" gutterBottom>
                  OR
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body2" align="left" gutterBottom>
                  Upload Cheque
                </Typography>
                <TextField
                  onChange={(e) => {
                    handleReceiptCheque(
                      // index,
                      e,
                      receiptCheque,
                      setReceiptCheque
                    );
                  }}
                  type="file"
                  accept=".png, .jpg, .jpeg"
                  fullWidth
                  size="small"
                  inputProps={{ multiple: true }}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Grid item xs={12}>
              <Button
                onClick={handleCloseModal}
                variant="contained"
                color="error"
                fullWidth
              >
                Cancel
              </Button>
            </Grid>
            <Grid item xs={12}>
              {/* <Button
                onClick={formik.handleSubmit}
                variant="contained"
                color="primary"
                fullWidth
              >
                Submit
              </Button> */}
              <Button
                onClick={formik.handleSubmit}
                variant="contained"
                color="primary"
                fullWidth
                disabled={formik.isSubmitting}
              >
                {formik.isSubmitting ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Submit"
                )}
              </Button>
            </Grid>
          </DialogActions>
        </Dialog>
      </Box>
    </Box>
  );
};

export default InvoiceDetails;
