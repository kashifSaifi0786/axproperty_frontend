import { MenuItem } from "@mui/material";
import React, { useMemo } from "react";
import { customCsvDownload, formatDate } from "../../../utils/commonMethods";
import { HrmsStatusObj, userTypes } from "../../../utils/menuItems";
import { useGetUserDataQuery } from "../../../store/services/user";

const ExportUser = ({ search, handleClose }) => {
  const { data, isFetching } = useGetUserDataQuery({
    page: "all",
    search: search,
  });

  const modifiedExportData = useMemo(() => {
    let result = data?.data?.map((item) => {
      return {
        "Employee Name": `${item.name} ${item.lastName || ""}`,
        ID: item.customId,
        "Emp Code": item.empCode,
        "Email Address": item.email,
        Role: userTypes[item.role],
        Status: HrmsStatusObj[item.status],
      };
    });
    return result;
  }, [data?.data]);

  const handleExport = () => {
    customCsvDownload(modifiedExportData);
    handleClose();
  };
  return (
    <MenuItem onClick={handleExport} disabled={isFetching}>
      Export as csv
    </MenuItem>
  );
};

export default ExportUser;
