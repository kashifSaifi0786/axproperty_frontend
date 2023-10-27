import React from "react";
import BasicDialog from "./BasicDialog";
import { Box, Button } from "@mui/material";

const ConfirmDialog = ({
  open,
  title,
  handleConfirm,
  handleClose,
  actionButtonLabel,
}) => {
  return (
    <BasicDialog open={open} handleClose={handleClose}>
      <Box>
        <Box sx={{ fontWeight: "bold", fontSize: "1.3rem", mb: "2rem" }}>
          {title}
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Button variant="contained" color="error" onClick={handleConfirm}>
            {actionButtonLabel}
          </Button>
          <Button variant="contained" onClick={handleClose}>
            Cancel
          </Button>
        </Box>
      </Box>
    </BasicDialog>
  );
};

export default ConfirmDialog;
