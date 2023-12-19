import React from "react";
import BasicDialog from "./BasicDialog";
import { Box, Button, CircularProgress } from "@mui/material";

const ConfirmDialog = ({
  open,
  title,
  handleConfirm,
  handleClose,
  actionButtonLabel,
  loading,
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
          <Button
            variant="contained"
            color="error"
            onClick={handleConfirm}
            disabled={loading}
          >
            {loading ? <CircularProgress size={25} /> : actionButtonLabel}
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
