import { MenuItem } from "@mui/material";
import React, { useMemo } from "react";
import { customCsvDownload, formatDate } from "../../../utils/commonMethods";
import {
  activeStatusObj,
  HrmsStatusObj,
  userTypes,
} from "../../../utils/menuItems";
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
        Role: userTypes[item?.role],
        Status: HrmsStatusObj[item?.status],
        Mobile: item.mobile ? item?.mobile : "N/A",
        "Email Address": item.email ? item?.email : "N/A",
        "Date of Birth": formatDate(item?.DOB),
        "Date of Joining": formatDate(item?.dateOfJoining),
        Salary: item?.salary,
        "Biometric Code": item?.empCode,
        "Active Status": activeStatusObj[item?.activeStatus],
        "Current Address": item.currentAddress?.currentAdd,
        "Current City": item?.currentAddress?.currentCity,
        "Current Country": item?.currentAddress?.currentCountry,
        "Post Code": item?.currentAddress?.currentPostCode,
        "Permanent Address": item?.permAddress?.permAdd,
        "Permanent City": item?.permAddress?.permCity,
        "Permanent Country": item?.permAddress?.permCountry,
        "Permanent Count": item?.permAddress?.permAdd,
        "Permanent Post Code": item?.permAddress?.permPostCode,
        "Bank Name": item?.bankDetails?.bankName,
        "Name on Bank Account": item?.bankDetails?.accountNumber,
        IBAN: item?.bankDetails?.sortCode,
        "Account Number": item?.bankDetails?.accountNumber,
        "Emergency Contact Name": item?.emergency?.egcMobile,
        "Emergency Contact": item?.emergency?.egcMobile,
        "Passport#": item?.passport?.passNumber,
        "Issue Date": formatDate(item?.passport?.passDateOfIssue),
        "Expiry Date": formatDate(item?.passport?.passExpiry),
        "Visa Type": item?.visa?.vType,
        "Visa Expiry Date": formatDate(item?.visa?.vExpiry),
        "Device ID": item?.deviceId,
        "Date of Exit": item?.exitDate ? formatDate(item.exitDate) : "",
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
