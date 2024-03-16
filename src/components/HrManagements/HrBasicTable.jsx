import { Box, Grid } from "@mui/material";
import {
  DataGrid,
  GridToolbarContainer,
  GridToolbarExport,
  GridToolbarQuickFilter,
} from "@mui/x-data-grid";
import React from "react";
import { CustomBox } from "./CustomBox";
import CustomDatePickerInput from "./CustomDatePickerInput";

const HrBasicTable = ({
  columns = [],
  rows = [],
  pageSize,
  style,
  sx,
  title,
  exportHide,
  showDateFilter = true,
  customButtons,
  ...props
}) => {
  return (
    <CustomBox
      style={{
        boxShadow: "3px 4px 10px 0px #00000012",
        borderRadius: "5px",
        marginTop: "1rem",
        ...style
      }}
    >
      <DataGrid
        {...props}
        autoHeight
        rows={rows}
        columns={columns}
        sx={{
          border: "none",
          "& .MuiDataGrid-columnHeaderTitle": {
            color: "#463812",
            fontSize: "15px",
            fontWeight: "600",
          },
          ...sx,
        }}
        disableColumnMenu
        disableRowSelectionOnClick
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: pageSize || 10,
            },
          },
        }}
        pageSizeOptions={[pageSize || 10]}
        slotProps={{
          baseButton: {
            sx: {},
          },
          toolbar: {
            title,
            customButtons,
            showDateFilter,
            exportHide,
          },
        }}
        slots={{
          toolbar: CustomToolbar,
        }}
      />
    </CustomBox>
  );
};

const CustomToolbar = ({ title,showDateFilter }) => {
  return (
    <GridToolbarContainer
      sx={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "1.5rem",
      }}
    >
      <Grid container rowSpacing={2} columnSpacing={4} mt={1}>
        <Grid item xs={12} sm={6} md={4}>
          <Box>
            {title && (
              <Box
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: "1rem", md: "1.5rem" },
                }}
              >
                {title}
              </Box>
            )}
          </Box>
        </Grid>
        <Grid item xs={12} sm={6} md={8}>
          <Box sx={{ display: "flex", gap:2, justifyContent: "end" }}>
           {showDateFilter && <CustomDatePickerInput placeholder="From" />}
           {showDateFilter && <CustomDatePickerInput placeholder="To" />}
            
            <GridToolbarExport />
            <GridToolbarQuickFilter variant="outlined" size="small" />
          </Box>
        </Grid>
      </Grid>
    </GridToolbarContainer>
  );
};

export default HrBasicTable;
