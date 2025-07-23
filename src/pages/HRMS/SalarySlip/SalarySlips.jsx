import React, { useEffect, useState } from "react";
import {
  Box,
  CircularProgress,
  IconButton,
  OutlinedInput,
  Typography,
} from "@mui/material";
import { Grid } from "@mui/material";
import HrBasicTable from "../../../components/HrManagements/HrBasicTable";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { HrmsStatusObj, isAdmin } from "../../../utils/menuItems";
import { userTypes } from "../../../utils/menuItems";
import { statusColor } from "../../../utils/menuItems";
import AttDashboardGraph from "../../../components/HrManagements/AttDashboardGraph";
import { formatDate } from "../../../utils/commonMethods";
import IssueList from "../../../components/HrManagements/Attendance/IssueList";
import UserLable from "../../../components/HrManagements/Dashboard/UserLabel";
import ExportModule from "../../../components/HrManagements/Attendance/ExportModul";
import { toast } from "react-toastify";
import DetailsSubTitle from "../../../components/HrManagements/DetailsSubTitle";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import AllInterviewList from "../../../components/HrManagements/AllInterviewList";
import { BackBox } from "../../../components/HrManagements/BackBox";
import AllHolidaysList from "../../../components/HrManagements/Holidays/AllHolidaysList";
import UsersAndDepartment from "../../../components/HrManagements/Holidays/UsersAndDepartment";
import SalarySlipsList from "../../../components/HrManagements/SalarySlips/SalarySlipsList";
import { Delete, Share, Download } from "@mui/icons-material";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import BasicDialog from "../../../components/BasicDialog";
import TuneIcon from "@mui/icons-material/Tune";
import SalaryAdvancedFilter from "../../../components/HrManagements/SalarySlips/SalaryAdvancedFilter";
import { clearQuery } from "../../../store/reducers/query";

const SalarySlips = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");
  const [downloading, setDownloading] = useState(false);
  const [openAdvanceSearch, setOpenAdvanceSearch] = useState(false);
  const [isAdvanceSearchApplied, setIsAdvanceSearchApplied] = useState(false);
  const [advanceSearchParams, setAdvanceSearchParams] = useState({});

  const handleBack = () => {
    window.history.back();
  };

  const handleSetAdvanceSearchParams = (params) => {
    setAdvanceSearchParams(params);
  };

  const handleClearAdvanceSearch = (params) => {
    setIsAdvanceSearchApplied(false);
    // dispatch(clearQuery());
  };

  const handleAdvanceSearchClose = () => {
    setOpenAdvanceSearch(false);
  };

  const handleExportSalaries = async () => {
    setDownloading(true);
    try {
      const response = await API_AXIOS.get(`${Apis.getSalarySlips}`, {
        params: { downloadExcel: 1 },
        responseType: "blob",
      });

      const fileName = `salary-slips-${
        new Date().toISOString().split("T")[0]
      }.xlsx`;

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", fileName);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);

      toast.success("Excel file downloaded successfully");
    } catch (error) {
      console.error("Download error:", error);
      toast.error("Failed to download Excel file");
    } finally {
      setDownloading(false);
    }
  };

  const handleAdvanceSearch = () => {
    setOpenAdvanceSearch(true);
  };

  return (
    <Box sx={{ width: "100%", overflowX: "hidden" }}>
      <BackBox onClick={handleBack} />
      <CustomBox style={{ border: "0.5px solid #cfcecb", marginTop: "2rem" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography
            sx={{ color: "#463812", fontSize: "18px", fontWeight: "700" }}
          >
            Salary Slips
          </Typography>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              columnGap: "10px",
            }}
          >
            <IconButton
              color="custom"
              onClick={handleExportSalaries}
              disabled={downloading}
            >
              {downloading ? (
                <CircularProgress size={20} color="inherit" />
              ) : (
                <Download />
              )}
              <Typography
                sx={{
                  color: "#463812",
                  fontSize: "16px",
                  fontWeight: "400",
                  ml: 1,
                }}
              >
                Export
              </Typography>
            </IconButton>

            <OutlinedInput
              size="small"
              placeholder="Search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
              }}
            />
            <IconButton color="custom" onClick={handleAdvanceSearch}>
              <TuneIcon />
            </IconButton>
          </Box>
        </Box>
      </CustomBox>
      <BasicDialog
        fullScreen={true}
        sx={{
          width: "96%",
          height: "80%",
          margin: "auto",
          marginTop: 12,
          "& .MuiPaper-root": {
            borderRadius: "11.7px",
            border: "1px solid #FFC857",
          },
          "& .MuiDialogContent-root::-webkit-scrollbar": {
            display: "none",
          },
        }}
        open={openAdvanceSearch}
        handleClose={handleAdvanceSearchClose}
      >
        <SalaryAdvancedFilter
          handleClose={handleAdvanceSearchClose}
          title={"Advance Search"}
          advanceSearchParams={advanceSearchParams}
          handleAdvanceSearchParams={(params) =>
            handleSetAdvanceSearchParams(params)
          }
          isAdvanceSearchApplied={isAdvanceSearchApplied}
          handleApplyAdvanceSearch={() => setIsAdvanceSearchApplied(true)}
          handleClearAdvanceSearch={() => setIsAdvanceSearchApplied(false)}
        />
      </BasicDialog>
      <SalarySlipsList
        search={search}
        setSearch={(val) => setSearch(val)}
        advanceSearchParams={advanceSearchParams}
        isAdvanceSearchApplied={isAdvanceSearchApplied}
        handleClearAdvanceSearch={() => setIsAdvanceSearchApplied(false)}
      />
    </Box>
  );
};
export default SalarySlips;
