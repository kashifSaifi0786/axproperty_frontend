import { Box, OutlinedInput } from "@mui/material";
import { DataGrid, GridToolbarContainer } from "@mui/x-data-grid";
import React, { useState } from "react";
import { useSelector } from "react-redux";

const ServerTable = ({
  columns = [],
  rows = [],
  pageSize,
  sx,
  title,
  subtitle,
  exportHide,
  showSearchBar = true,
  enableRowSelection = true,
  customButtons,
  rowCountState,
  paginationModel,
  setPaginationModel,
  onRowSelectionModelChange,
  rowSelectionModel,
  onSearchChange,
  loading = false,
  ...props
}) => {
  return (
    <Box
      sx={{
        p: { xs: "0.5rem", md: "1.5rem" },
        bgcolor: "#FCFAFA",
        boxShadow: 2,
        borderRadius: 2,
        // maxHeight: 800,
        height: 800,
      }}
    >
      <DataGrid
        checkboxSelection={enableRowSelection}
        {...props}
        // autoHeight
        rows={rows}
        columns={columns}
        rowCount={rowCountState}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
        loading={loading}
        paginationMode="server"
        onRowSelectionModelChange={onRowSelectionModelChange}
        rowSelectionModel={rowSelectionModel}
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
        // initialState={{
        //   pagination: {
        //     paginationModel: {
        //       pageSize: pageSize || 20,
        //     },
        //   },
        // }}
        pageSizeOptions={[pageSize || 20, 40, 100]}
        slotProps={{
          baseButton: {
            sx: {},
          },
          toolbar: {
            title,
            subtitle,
            customButtons,
            onSearchChange,
            showSearchBar,
            // exportHide,
          },
        }}
        slots={{
          toolbar: (props) => (
            <CustomToolbar
              {...props}
              title={title}
              customButtons={customButtons}
              onSearchChange={onSearchChange}
              showSearchBar={showSearchBar}
            />
          ),
        }}
      />
    </Box>
  );
};

const CustomToolbar = ({
  title,
  subtitle,
  customButtons,
  exportHide,
  onSearchChange,
  showSearchBar,
}) => {
  const [search, setSearch] = useState("");
  const { auth } = useSelector((state) => state.auth);

  return (
    <>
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
          {customButtons}
          {showSearchBar && (
            <OutlinedInput
              size="small"
              placeholder="Search..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                if (onSearchChange) {
                  onSearchChange(e.target.value);
                }
              }}
            />
          )}
          {/* {exportHide ||
        (auth?.role !== "sup_admin" && auth?.role !== "sub_admin") ? null : (
          <GridToolbarExport />
        )}
        <GridToolbarQuickFilter variant="outlined" size="small" /> */}
        </Box>
      </GridToolbarContainer>

      {subtitle && (
        <Box
          sx={{
            fontWeight: 600,
            fontSize: { xs: "0.8rem", md: "1.1rem" },
            paddingLeft: "8px",
          }}
        >
          {subtitle}
        </Box>
      )}
    </>
  );
};

export default ServerTable;
