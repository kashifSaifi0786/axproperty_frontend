import React, { useState } from "react";
import {
  TextField,
  Box,
  CircularProgress,
  InputAdornment,
} from "@mui/material";
import { API_AXIOS_MULTIPART } from "../http/interceptor";
import Apis from "../utils/apis";

const FileUpload = ({
  label,
  name = "files",
  acceptedFormats,
  onChange,
  error,
  labelSx,
}) => {
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = async (e) => {
    const selectedFile = e.target.files[0];
    console.log("selectedFile", selectedFile);

    if (selectedFile) {
      setFile(selectedFile);
      setFileError("");

      try {
        setLoading(true);
        const formData = new FormData();
        formData.append(name, selectedFile);

        const { data } = await API_AXIOS_MULTIPART.post(
          `${Apis.uploadFile}`,
          formData
        );
        console.log("data", data);

        onChange(data);
        setLoading(false);
      } catch (error) {
        console.error("File upload failed", error);
        setFileError("Upload failed. Please try again.");
        setLoading(false);
      }
    }
  };

  return (
    <Box sx={{ mb: 1 }}>
      <Box
        sx={{
          fontSize: 18,
          fontWeight: 500,
          mb: 1,
          ...labelSx,
        }}
      >
        {label}
      </Box>
      <TextField
        type="file"
        name={name}
        accept={acceptedFormats}
        fullWidth
        size="small"
        onChange={handleFileChange}
        disabled={loading}
        InputProps={{
          endAdornment: loading ? (
            <InputAdornment position="end">
              <CircularProgress size={20} />
            </InputAdornment>
          ) : null,
        }}
      />

      {fileError && <Box sx={{ color: "red", mt: 1 }}>{fileError}</Box>}
      {error && <Box sx={{ color: "red", mt: 1 }}>{error}</Box>}
    </Box>
  );
};

export default FileUpload;
