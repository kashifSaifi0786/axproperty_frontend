import { Box, Grid, TextField } from "@mui/material";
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
  exportHide = true,
  showDateFilter = true,
  searchFilter = true,
  customButtons,
  rowCountState,
  paginationModel,
  setPaginationModel,
  hideFooterPagination = false,
  hideSearch = false,
  loading = false,
  footer = undefined,
  handleSearchChange,
  setStartDate,
  setEndDate,
  ...props
}) => {
  return (
    <CustomBox
      style={{
        boxShadow: "3px 4px 10px 0px #00000012",
        borderRadius: "5px",
        marginTop: "2rem",
        ...style,
      }}
    >
      <DataGrid
        {...props}
        autoHeight
        rows={rows}
        columns={columns}
        rowCount={rowCountState}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
        loading={loading}
        paginationMode="server"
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
        hideFooterPagination={hideFooterPagination}
        slotProps={{
          baseButton: {
            sx: {},
          },
          toolbar: {
            title,
            customButtons,
            showDateFilter,
            hideSearch,
            searchFilter,
            exportHide,
            handleSearchChange,
            setStartDate,
            setEndDate,
          },
        }}
        slots={{
          toolbar: CustomToolbar,
          footer,
        }}
      />
    </CustomBox>
  );
};

const CustomToolbar = ({
  title,
  showDateFilter,
  searchFilter,
  hideSearch,
  handleSearchChange,
  setStartDate,
  setEndDate,
}) => {
  return (
    <GridToolbarContainer
      sx={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "1.5rem",
      }}
    >
      {/* <Grid container rowSpacing={2} columnSpacing={4} mt={1}>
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
          <Box sx={{ display: "flex", gap: 2, justifyContent: "end" }}>
            {showDateFilter && <CustomDatePickerInput placeholder="From" />}
            {showDateFilter && <CustomDatePickerInput placeholder="To" />}
            {showDateFilter && <GridToolbarExport />}
            {searchFilter && (
              <GridToolbarQuickFilter variant="outlined" size="small" />
            )}
          </Box>
        </Grid>
      </Grid> */}

      <Box>
        {title && (
          <Box
            sx={{
              fontWeight: 700,
              fontSize: { xs: "1rem", md: "1.2rem" },
            }}
          >
            {title}
          </Box>
        )}
      </Box>
      <Box
        sx={{ display: "flex", gap: 2, justifyContent: "end", width: "80%" }}
      >
        {showDateFilter && (
          <>
            <CustomDatePickerInput
              placeholder="From"
              onChange={(v) => {
                if (setStartDate) {
                  setStartDate(v);
                }
              }}
            />
            <CustomDatePickerInput
              placeholder="To"
              onChange={(v) => {
                if (setEndDate) {
                  setEndDate(v);
                }
              }}
            />
          </>
        )}
        {showDateFilter && <GridToolbarExport />}
        {
          !hideSearch && (<TextField
            size="small"
            placeholder="Search"
            onChange={(e) => handleSearchChange(e.target.value)}
          />)
        }
        {/* {searchFilter && (
            <GridToolbarQuickFilter variant="outlined" size="small"/>
          )} */}
      </Box>
    </GridToolbarContainer>
  );
};

export default HrBasicTable;
