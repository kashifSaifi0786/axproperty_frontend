import React from "react";
import CustomDialog from "./CustomDialog";
import { Box } from "@mui/material";

const ConfirmDialog = ({ open, handleClose,  id, children }) => {
   
  return (
    <CustomDialog
      open={open}
      handleClose={handleClose}
      id={id}
      // sx={{ padding: "4rem 4rem", "@media(max-width: 600px)": {width: "auto"} }}
    >
      <Box>{children}</Box>
    </CustomDialog>
  );
};

export default ConfirmDialog;
