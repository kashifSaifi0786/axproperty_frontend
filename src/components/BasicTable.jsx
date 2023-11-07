import { Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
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

const BasicTable = ({ columns = [], rows = [], pageSize, sx, ...props }) => {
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
      />
    </Box>
  );
};

export default BasicTable;
