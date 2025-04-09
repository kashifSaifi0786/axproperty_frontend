import React, { useState } from "react";
import { TextField, Box, CircularProgress } from "@mui/material";
import { API_AXIOS_MULTIPART } from "../http/interceptor";
import Apis from "../utils/apis";

// const FileUpload = ({
//   label,
//   name,
//   acceptedFormats,
//   error,
//   onChange,
//   onApiResponse,
// }) => {
//   const [file, setFile] = useState(null);
//   const [fileError, setFileError] = useState("");
//   const [loading, setLoading] = useState(false);
//   console.log("file", file);
//   // Handle file change and API upload
//   const handleFileChange = async (e) => {
//     const selectedFile = e.target.files[0];
//     console.log("selectedFile", selectedFile);
//     if (selectedFile) {
//       setFile(selectedFile);
//       setFileError("");

//       try {
//         setLoading(true);
//         const formData = new FormData();
//         formData.append(name, selectedFile);
//         const { data } = await API_AXIOS_MULTIPART.post(
//           `${Apis.uploadFile}`,
//           formData
//         );
//         console.log("data", data);
//         onChange(data.data);
//         // onChange(name, selectedFile);
//         setLoading(false);
//       } catch (error) {
//         console.error("File upload failed", error);
//         setFileError("Upload failed. Please try again.");
//         setLoading(false);
//       }
//     }
//   };

//   // Handle blur event for validation
//   const handleBlur = () => {
//     if (!file) {
//       setFileError(`Please upload a valid ${label}.`);
//     }
//   };

//   return (
//     <Box sx={{ mb: 2 }}>
//       <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>{label}</Box>
//       <TextField
//         type="file"
//         name={name}
//         accept={acceptedFormats}
//         fullWidth
//         size="small"
//         onChange={handleFileChange}
//         onBlur={handleBlur}
//         disabled={loading}
//       />
//       {loading && <CircularProgress sx={{ mt: 1 }} size={24} />}
//       {fileError && <Box sx={{ color: "red", mt: 1 }}>{fileError}</Box>}
//       {error && <Box sx={{ color: "red", mt: 1 }}>{error}</Box>}
//     </Box>
//   );
// };
const FileUpload = ({
  label,
  name = "files",
  acceptedFormats,
  onChange,
  error,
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
      <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>{label}</Box>
      <TextField
        type="file"
        name={name}
        accept={acceptedFormats}
        fullWidth
        size="small"
        onChange={handleFileChange}
        // onBlur={handleBlur}
        disabled={loading}
      />
      {loading && <CircularProgress sx={{ mt: 1 }} size={24} />}
      {fileError && <Box sx={{ color: "red", mt: 1 }}>{fileError}</Box>}
      {error && <Box sx={{ color: "red", mt: 1 }}>{error}</Box>}
    </Box>
  );
};

//   export default FileUpload

export default FileUpload;
