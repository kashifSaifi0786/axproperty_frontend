import { FileDownload } from "@mui/icons-material";
import { Button } from "@mui/material";
import { useState } from "react";
import BasicDialog from "../../BasicDialog";
import ExportAtt from "./ExportAtt";
import { checkPermission } from "../../../utils/commonMethods";
import { useUserPermission } from "../../../hooks/user";
import { useSelector } from "react-redux";

const ExportModule = ({ search, issue = false }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const { auth } = useSelector((state) => state.auth);
  const perm = useUserPermission(auth?._id);

  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return checkPermission(perm, "HRMS", "attendanceExport", auth?.role) ? (
    <>
      <Button size="small" onClick={handleClick} startIcon={<FileDownload />}>
        Export
      </Button>
      <BasicDialog open={open} handleClose={handleClose}>
        <ExportAtt search={search} handleClose={handleClose} issue={issue} />
      </BasicDialog>
    </>
  ) : null;
};

export default ExportModule;
