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
  showFooter = true, // Prop to toggle footer (pagination)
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
        rows={rows}
        columns={columns}
        sx={{
          border: "none",
          "& .MuiDataGrid-columnHeaderTitle": {
            color: "black",
            fontWeight: "700",
          },
          "& .MuiDataGrid-footerContainer": {
            display: showFooter ? "flex" : "none", // Hide footer if showFooter is false
            borderTop: footerBorder ? "1px solid #ccc" : "none",
          },
          "& .MuiTablePagination-root": {
            display: showFooter ? "block" : "none", // Hide pagination if showFooter is false
          },
          ...sx,
        }}
        disableColumnMenu
        disableRowSelectionOnClick
        pagination={showFooter} // Enable pagination only if showFooter is true
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: pageSize || 20,
            },
          },
        }}
        pageSizeOptions={showFooter ? [pageSize || 5, 10, 20] : []} // Hide options if footer is hidden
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
