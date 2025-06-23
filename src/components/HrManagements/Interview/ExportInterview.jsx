import { MenuItem } from "@mui/material";
import { useState } from "react";
import { saveAs } from "file-saver";
import { API_AXIOS } from "../../../http/interceptor";

const ExportInterview = ({
  search = "",
  handleClose,
  api,
  params = {},
  module,
}) => {
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    setLoading(true);
    try {
      const response = await API_AXIOS.get(api, {
        params: {
          ...params,
          downloadExcel: true,
        },
        responseType: "blob",
      });
      const blob = new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      saveAs(blob, `${module}.xlsx`);
      if (handleClose) handleClose();
    } catch (error) {
      console.error("Error downloading the Excel file", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <MenuItem onClick={handleExport} disabled={loading}>
      Export as Excel
    </MenuItem>
  );
};

export default ExportInterview;
