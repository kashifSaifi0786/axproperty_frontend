import { Box, Button, TextField } from "@mui/material";
import React, { useState } from "react";
import LoadButton from "../LoadButton";
import { toast } from "react-toastify";
import { API_AXIOS, API_AXIOS_MULTIPART } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { useDispatch } from "react-redux";
import { bookingsApi } from "../../store/services/booking";
import { useGetBookingDetailsByIdQuery } from "../../store/services/bookingDetail";

const UploadCaseFile = ({ handleClose, buttonColor, id }) => {
  const dispatch = useDispatch();
  const [remarks, setRemarks] = useState("");
  const [caseFile, setCaseFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const { refetch } = useGetBookingDetailsByIdQuery(id);

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    setCaseFile(file);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const formData = new FormData();

      formData.append("remarks", remarks);
      formData.append("caseFile", caseFile);

      const { data } = await API_AXIOS_MULTIPART.post(
        `${Apis.caseFileUpload}/${id}`,
        formData
      );
      refetch();
      dispatch(bookingsApi.util.invalidateTags(["Bookings"]));
      handleClose();
      toast.success(data);
    } catch (err) {
      toast.error(err || err?.response?.data);
    }
    setLoading(false);
  };

  return (
    <Box
      sx={{
        pt: 1,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        minWidth: { md: 400 },
      }}
    >
      <TextField
        value={remarks}
        onChange={(e) => setRemarks(e.target.value)}
        size="small"
        label={"Remarks"}
        multiline
        rows={3}
      />
      <TextField onChange={handleFileChange} size="small" type="file" />
      <Box
        sx={{
          mt: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          gap: 2,
        }}
      >
        <Button
          onClick={handleClose}
          color="primary"
          variant="contained"
          size="small"
        >
          Close
        </Button>
        <LoadButton
          loading={loading}
          onClick={handleSubmit}
          color={buttonColor || "custom"}
          variant="contained"
          size="small"
        >
          {"Submit"}
        </LoadButton>
      </Box>
    </Box>
  );
};

export default UploadCaseFile;
