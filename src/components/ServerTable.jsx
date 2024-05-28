import { Box } from "@mui/material";
import {
  DataGrid,
  GridToolbarContainer,
  GridToolbarExport,
  GridToolbarQuickFilter,
} from "@mui/x-data-grid";
import React from "react";
import { useSelector } from "react-redux";

const ServerTable = ({
  columns = [],
  rows = [],
  pageSize,
  sx,
  title,
  loading = false,
  rowCountState,
  paginationModel,
  setPaginationModel,
  getRowId,
  exportHide,
  customButtons,
  ...props
}) => {
  return (
    <Box
      sx={{
        p: { xs: "0.5rem", md: "1.5rem" },
        bgcolor: "#FCFAFA",
        boxShadow: 2,
        borderRadius: 2,
        height: 800
      }}
    >
      <DataGrid
       // checkboxSelection
        {...props}
        // autoHeight
        rows={rows}
        paginationMode="server"
        columns={columns}
        rowCount={rowCountState}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
        getRowId={getRowId}
        loading={loading}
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
        slotProps={{
          baseButton: {
            sx: {},
          },
          toolbar: {
            title,
            customButtons,
            exportHide,
          },
        }}
        slots={{
          toolbar: CustomToolbar,
        }}
      />
    </Box>
  );
};

const CustomToolbar = ({ title, customButtons, exportHide }) => {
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
        <GridToolbarQuickFilter variant="outlined" size="small" />
      </Box>
    </GridToolbarContainer>
  );
};

export default ServerTable;
