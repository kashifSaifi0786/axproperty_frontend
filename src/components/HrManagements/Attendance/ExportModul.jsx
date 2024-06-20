import { FileDownload } from "@mui/icons-material";
import { Button } from "@mui/material";
import { useState } from "react";
import BasicDialog from "../../BasicDialog";
import ExportAtt from "./ExportAtt";

const ExportModule = ({ search, issue = false }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <Button size="small" onClick={handleClick} startIcon={<FileDownload />}>
        Export
      </Button>
      <BasicDialog open={open} handleClose={handleClose}>
        <ExportAtt search={search} handleClose={handleClose} issue={issue} />
      </BasicDialog>
    </>
  );
};

export default ExportModule;
