import { MenuItem } from "@mui/material";
import React, { useMemo } from "react";
import {
  checkInTeam,
  customCsvDownload,
  formatDate,
} from "../../../utils/commonMethods";
import { HrmsStatusObj, userTypes } from "../../../utils/menuItems";
import { useGetAttendaceDataQuery } from "../../../store/services/attendance";
import { useSelector } from "react-redux";

const ExportAtt = ({ search, handleClose, startDate, endDate }) => {
  const { teams } = useSelector((state) => state.teams);
  const { data, isFetching } = useGetAttendaceDataQuery({
    page: "all",
    search: search,
    startDate: startDate,
    endDate: endDate,
  });

  const modifiedExportData = useMemo(() => {
    let result = data?.data?.map((item) => {
      const userId = item.user;
      const team = checkInTeam(teams, { _id: userId });

      return {
        "Employee Name": `${item.name} ${item.lastName}`,
        Date: formatDate(item.createdAt),
        Role: userTypes[item.role],
        "Email Address": item.email,
        "Mobile No.": item.mobile?.replace("+", ""),
        Status: HrmsStatusObj[item.status],
        Team: team?.name,
      };
    });
    return result;
  }, [data?.data, teams]);

  const handleExport = () => {
    customCsvDownload(modifiedExportData);
    handleClose()
  };
  return (
    <MenuItem onClick={handleExport} disabled={isFetching}>
      Export as csv
    </MenuItem>
  );
};

export default ExportAtt;
