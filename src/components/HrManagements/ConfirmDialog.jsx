import React from "react";
import CustomDialog from "./CustomDialog";
import { Box} from "@mui/material";

const ConfirmDialog = ({
  open,
  children,
}) => {
  return (
    <>
      <CustomDialog
        open={open}
        sx={{ padding: "4rem 4rem" }}
      >
        <Box>
          {children}
        </Box>
      </CustomDialog>
    </>
  );
};

export default ConfirmDialog;
