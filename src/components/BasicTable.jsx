import { Box } from "@mui/material";
import {
  DataGrid,
  GridToolbarContainer,
  GridToolbarExport,
  GridToolbarQuickFilter,
} from "@mui/x-data-grid";
import React from "react";
import { useSelector } from "react-redux";

const BasicTable = ({
  columns = [],
  rows = [],
  pageSize,
  sx,
  title,
  exportHide,
  searchHide,
  customButtons,
  footer = true,
  footerBorder = true,
  height = "800px",
  ...props
}) => {
  return (
    <Box
      sx={{
        p: { xs: "0.5rem", md: "1.5rem" },
        bgcolor: "#FCFAFA",
        boxShadow: 2,
        borderRadius: 2,
      }}
      height={height}
    >
      <DataGrid
        checkboxSelection
        {...props}
        // autoHeight
        rows={rows}
        columns={columns}
        sx={{
          border: "none",
          "& .MuiDataGrid-columnHeaderTitle": {
            color: "black",
            fontWeight: "700",
          },
          "& .MuiDataGrid-footerContainer": {
            borderTop: footerBorder ? "1px solid #ccc" : "none",
          },
          "& .MuiTablePagination-root": {
            borderTop: footerBorder ? "1px solid transparent" : "none",
          },
          ...sx,
        }}
        disableColumnMenu
        disableRowSelectionOnClick
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: pageSize || 20,
            },
          },
        }}
        // pageSizeOptions={[pageSize || 5, 10, 20]}
        pageSizeOptions={footer ? [pageSize || 5, 10, 20] : 0}
        slotProps={{
          baseButton: {
            sx: {},
          },
          toolbar: {
            title,
            customButtons,
            exportHide,
            searchHide,
          },
        }}
        slots={{
          toolbar: CustomToolbar,
        }}
      />
    </Box>
  );
};

const CustomToolbar = ({ title, customButtons, exportHide, searchHide }) => {
  const { auth } = useSelector((state) => state.auth);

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
          <Box
            sx={{
              fontWeight: 700,
              fontSize: { xs: "1rem", md: "1.7rem" },
            }}
          >
            {title}
          </Box>
        )}
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        {exportHide ||
        (auth?.role !== "sup_admin" && auth?.role !== "sub_admin") ? null : (
          <GridToolbarExport />
        )}
        {customButtons}
        {!searchHide && (
          <GridToolbarQuickFilter variant="outlined" size="small" />
        )}
      </Box>
    </GridToolbarContainer>
  );
};

export default BasicTable;
