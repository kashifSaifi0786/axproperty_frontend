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
import { useSelector } from "react-redux";
import { isAdmin } from "../../utils/menuItems";

const HrBasicTable = ({
  columns = [],
  rows = [],
  pageSize,
  style,
  sx,
  title,
  exportHide = false,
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
  startDate,
  endDate,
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
            startDate,
            endDate,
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
  customButtons,
  exportHide,
  hideSearch,
  handleSearchChange,
  startDate = "",
  endDate = "",
  setStartDate,
  setEndDate,
}) => {
  const { auth } = useSelector((state) => state.auth);

  return (
    <GridToolbarContainer
      sx={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "1.5rem",
      }}
    >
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
        sx={{
          display: "flex",
          gap: 2,
          alignItems: "center",
          justifyContent: "end",
          width: "80%",
          "@media(max-width: 600px)": {
            width: "100%",
            justifyContent: "space-between",
            textAlign: "center",
          },
        }}
      >
        {showDateFilter && (
          <>
            <CustomDatePickerInput
              placeholder="From"
              value={startDate}
              onChange={(v) => {
                if (setStartDate) {
                  setStartDate(v);
                }
              }}
            />
            <CustomDatePickerInput
              placeholder="To"
              value={endDate}
              onChange={(v) => {
                if (setEndDate) {
                  setEndDate(v);
                }
              }}
            />
          </>
        )}
        {customButtons && customButtons}
        {isAdmin.includes(auth?.role) && !exportHide && <GridToolbarExport />}
        {!hideSearch && (
          <TextField
            size="small"
            placeholder="Search"
            onChange={(e) => {
              if (handleSearchChange) handleSearchChange(e.target.value);
            }}
            sx={{
              "@media(max-width: 600px)": {
                width: "100%",
              },
            }}
          />
        )}
        {/* {searchFilter && (
            <GridToolbarQuickFilter variant="outlined" size="small"/>
          )} */}
      </Box>
    </GridToolbarContainer>
  );
};

export default HrBasicTable;
