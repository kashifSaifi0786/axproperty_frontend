import React from "react";
import CustomDialog from "./CustomDialog";
import { Box} from "@mui/material";

const ConfirmDialog = ({
  open,
  id,
  children,
}) => {
  return (
    <>
      <CustomDialog
        open={open}
        id={id}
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
