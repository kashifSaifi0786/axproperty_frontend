import React from "react";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";

const CustomDialog = ({
  children,
  open,
  handleClose,
  fullScreen,
  width = "100%",
  sx = {},
}) => {
  return (
    <Dialog
      fullScreen={fullScreen}
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: "7.5px",
          boxShadow: "2.8125px 2.8125px 8.4375px 0px #0000002E",
          width,
          "@media(max-width: 600px)": {
            width: "100%",
          },
        },
        // ...sx,
      }}
      open={open}
      onClose={handleClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <DialogContent>{children}</DialogContent>
    </Dialog>
  );
};

export default CustomDialog;
