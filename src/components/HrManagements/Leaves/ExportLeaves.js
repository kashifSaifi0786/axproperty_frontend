import { MenuItem } from "@mui/material";
import React, { useMemo } from "react";
import { useGetLeavesDataQuery } from "../../../store/services/leaves";
import { customCsvDownload, formatDate } from "../../../utils/commonMethods";
import { HrmsStatusObj, LeaveTypeObj } from "../../../utils/menuItems";

const ExportLeaves = ({ search, handleClose }) => {
  const { data, isFetching } = useGetLeavesDataQuery({ page: "all", search });

  const modifiedExportData = useMemo(() => {
    return data?.data?.map((item) => {
      return {
        "Employee Name": `${item.name} ${item.lastName || ''}`,
        "Applied Date": formatDate(item.createdAt),
        Remarks: item.remarks,
        "Pay Type": LeaveTypeObj[item.payType],
        "Leave Days": item.days,

        Status: HrmsStatusObj[item.status],
      };
    });
  }, [data?.data]);

  const handleExport = () => {
    customCsvDownload(modifiedExportData)
    handleClose()
  };
  return (
    <MenuItem onClick={handleExport} disabled={isFetching}>
      Export as csv
    </MenuItem>
  );
};

export default ExportLeaves;
