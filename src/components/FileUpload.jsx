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
  onChange, // We just need this to log the response
  error,
}) => {
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle file change and API upload
  const handleFileChange = async (e) => {
    const selectedFile = e.target.files[0];
    console.log("selectedFile", selectedFile);

    if (selectedFile) {
      setFile(selectedFile);
      setFileError(""); // Clear previous errors

      try {
        setLoading(true);
        const formData = new FormData();
        formData.append(name, selectedFile);

        // API call to upload the file
        const { data } = await API_AXIOS_MULTIPART.post(
          `${Apis.uploadFile}`, // Ensure this points to your API endpoint
          formData
        );
        console.log("data", data);

        // Trigger onChange to return the API response
        onChange(data); // Pass the API response to the parent via onChange
        setLoading(false); // Stop loading spinner
      } catch (error) {
        console.error("File upload failed", error);
        setFileError("Upload failed. Please try again."); // Set error message
        setLoading(false); // Stop loading spinner
      }
    }
  };

  // Handle blur event for validation
  //   const handleBlur = () => {
  //     if (!file) {
  //       setFileError(`Please upload a valid ${label}.`);
  //     }
  //   };

  return (
    <Box sx={{ mb: 2 }}>
      <Box sx={{ fontSize: 18, mb: 1, fontWeight: 500 }}>{label}</Box>
      <TextField
        type="file"
        name={name}
        accept={acceptedFormats}
        fullWidth
        size="small"
        onChange={handleFileChange}
        // onBlur={handleBlur}
        disabled={loading} // Disable file input when uploading
      />
      {loading && <CircularProgress sx={{ mt: 1 }} size={24} />}
      {fileError && <Box sx={{ color: "red", mt: 1 }}>{fileError}</Box>}
      {error && <Box sx={{ color: "red", mt: 1 }}>{error}</Box>}
    </Box>
  );
};

//   export default FileUpload

export default FileUpload;
