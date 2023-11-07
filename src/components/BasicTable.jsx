import { Delete } from "@mui/icons-material";
import { Box } from "@mui/material";
import {
  DataGrid,
  GridToolbar,
  GridToolbarContainer,
  GridToolbarExport,
  GridToolbarQuickFilter,
} from "@mui/x-data-grid";
import React from "react";

// const rows = [
//   { id: 1, col1: "Hello", col2: "World" },
//   { id: 2, col1: "DataGridPro", col2: "is Awesome" },
//   { id: 3, col1: "MUI", col2: "is Amazing" },
// ];

// const columns = [
//   { field: "col1", headerName: "Column 1", width: 150 },
//   { field: "col2", headerName: "Column 2", width: 150 },
// ];

const BasicTable = ({
  columns = [],
  rows = [],
  pageSize,
  sx,
  title,
  customButtons,
  ...props
}) => {
  return (
    <Box
      sx={{ p: "1.5rem", bgcolor: "#FCFAFA", boxShadow: 2, borderRadius: 2 }}
    >
      {/* <Box>All Users</Box> */}
      <DataGrid
        checkboxSelection
        {...props}
        autoHeight
        rows={rows}
        columns={columns}
        sx={{
          border: "none",
          "& .MuiDataGrid-columnHeaderTitle": {
            color: "black",
            fontWeight: "700",
          },
          ...sx,
        }}
        disableColumnMenu
        disableRowSelectionOnClick
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: pageSize || 5,
            },
          },
        }}
        pageSizeOptions={[pageSize || 5]}
        slotProps={{
          baseButton: {
            sx: {},
          },
          toolbar: {
            title,
            customButtons,
          },
        }}
        slots={{
          toolbar: CustomToolbar,
        }}
      />
    </Box>
  );
};

const CustomToolbar = ({ title, customButtons }) => {
  return (
    <GridToolbarContainer
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Box>
        {title && (
          <Box sx={{ fontWeight: 700, fontSize: "1.7rem" }}>{title}</Box>
        )}
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <GridToolbarExport />
        {customButtons}
        <GridToolbarQuickFilter variant="outlined" size="small" />
      </Box>
    </GridToolbarContainer>
  );
};

export default BasicTable;
