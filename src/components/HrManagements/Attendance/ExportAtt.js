import { Box, Button, MenuItem } from "@mui/material";
import React, { useMemo, useState } from "react";
import {
  checkInTeam,
  customCsvDownload,
  formatDate,
  formatTime,
} from "../../../utils/commonMethods";
import {
  AttResolveObj,
  HrmsStatusObj,
  punchType,
  userTypes,
} from "../../../utils/menuItems";
import { useGetAttendaceDataQuery } from "../../../store/services/attendance";
import { useSelector } from "react-redux";
import CustomDatePickerInput from "../CustomDatePickerInput";
import dayjs from "dayjs";
import LoadButton from "../../LoadButton";

const ExportAtt = ({ search, handleClose, issue = false }) => {
  const [startDate, setStartDate] = useState(
    dayjs().subtract(1, "month").startOf("day")
  );
  const [endDate, setEndDate] = useState(dayjs().endOf("day"));
  const { teams } = useSelector((state) => state.teams);
  const { data, isFetching } = useGetAttendaceDataQuery({
    page: "all",
    search: search,
    startDate: startDate.toDate(),
    endDate: endDate.toDate(),
    issue,
  });

  const modifiedExportData = useMemo(() => {
    let result = data?.data?.map((item) => {
      const userId = item.user;
      const team = checkInTeam(teams, { _id: userId });

      return {
        "Employee Name": `${item.name} ${item.lastName || ""}`,
        Date: formatDate(item.createdAt),
        Role: userTypes[item.role],
        "Email Address": item.email,
        "Mobile No.": item.mobile?.replace("+", ""),
        "Punch In": item?.punchedIn ? formatTime(item.punchedIn) : "",
        "Punch In Type": punchType[item?.punchedInType],
        "Punch In Location": item?.punchInMeetingLocation,
        "Punch Out": item?.punchedOut ? formatTime(item.punchedOut) : "",
        "Punch Out Type": punchType[item?.punchedOutType],
        "Punch Out Location": item?.punchOutMeetingLocation,
        Status: HrmsStatusObj[item.status],
        ...(issue && { Resove: AttResolveObj[item.resolve] }),
        Team: team?.name,
      };
    });
    return result;
  }, [data?.data, teams, issue]);

  const handleExport = () => {
    customCsvDownload(modifiedExportData);
    handleClose();
  };
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
      From
      <CustomDatePickerInput
        placeholder="From"
        value={startDate}
        onChange={(newValue) => setStartDate(newValue)}
      />
      To
      <CustomDatePickerInput
        placeholder="To"
        value={endDate}
        onChange={(newValue) => setEndDate(newValue)}
      />
      <LoadButton
        onClick={handleExport}
        size="small"
        color={"custom"}
        loading={isFetching}
        variant="contained"
      >
        Export as csv
      </LoadButton>
    </Box>
  );
};

export default ExportAtt;
