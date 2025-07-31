import { Box, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, List, ListItem, Menu, MenuItem } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MoreVert } from "@mui/icons-material";
import { Link, useSearchParams } from "react-router-dom";
import { updateSearchParams } from "../../utils/commonMethods";
import ServerTable from "../../components/ServerTable";
import TeamIncentiveHeader from "../../components/TeamIncentive/TeamIncentive";
import { useGetTeamIncentivesDataQuery } from "../../store/services/Incentive";

const TeamInvoiceList = () => {
  const { auth } = useSelector((state) => state.auth);
  const { type } = useSelector((state) => state.query);
  const [expenseType, setExpenseType] = useState(
    localStorage.getItem("incentiveType") || "incentive"
  );
  const [search, setSearch] = useState("");
  const [rowSelectionModel, setRowSelectionModel] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchValue, setSearchValue] = useState("");
  const [paginationModel, setPaginationModel] = useState({
    page: searchParams.get("page") || 0,
    pageSize: 10,
  });
  const [openInfo, setOpenInfo] = React.useState(false);

  let params = {
    page: parseInt(searchParams.get("page")) + 1 || 1,
    limit: paginationModel.pageSize,
    search,
  };
  const {
    data: teamIncentiveData,
    refetch,
    isFetching,
  } = useGetTeamIncentivesDataQuery(params);


  useEffect(() => {
    setPaginationModel((model) => ({
      ...model,
      page: searchParams.get("page"),
    }));
  }, [searchParams.get("page")]);

  useEffect(() => {
    const debounceTime = setTimeout(() => {
      setSearch(searchValue);
      // setSearchParams({ page: 0 });
    }, 500);

    return () => {
      clearTimeout(debounceTime);
    };
  }, [searchValue]);


  const statusObj = {
    "in_progress": "In Progress",
    "ready_to_go": "Ready To Go",
    "paid_out": "Paid Out",
  }

    const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];


  const columns = [
    {
      field: "userId",
      headerName: "User Name",
      valueGetter: (params) => params?.row?.userId?.name, //add role
      minWidth: 200,
      flex: 1,
    },
    {
      field: "teamId",
      headerName: "Team",
      valueGetter: (params) => params?.row?.teamId?.name,
      minWidth: 150,
      flex: 1,
    },
    {
      field: "month",
      headerName: "Month",
      valueGetter: (params) => months[params?.row?.month] ?? "N/A",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "year",
      headerName: "Year",
      valueGetter: (params) => params?.row?.year,
      minWidth: 150,
      flex: 1,
    },
    {
      field: "status",
      headerName: "Status",
      valueGetter: (params) => statusObj?.[params?.row?.status] ?? "In Progress",
      minWidth: 150,
      flex: 1,
    },
    {
      field: "incentiveAmount",
      headerName: "Incentive Amount",
      valueGetter: (params) => params?.row?.incentiveAmount,
      minWidth: 150,
      flex: 1,
    },
    {
      field: "paidAmount",
      headerName: "Paid Amount",
      valueGetter: (params) => params?.row?.paidAmount,
      minWidth: 150,
      flex: 1,
    },
    {
      field: "action",
      headerName: "Action",
      renderCell: (params) => <More {...params} />,
      sortable: false,
      minWidth: 80,
      flex: 1,
    },
  ];

  return (
    <Box>
      <TeamIncentiveHeader
        expenseType={expenseType}
        setExpenseType={setExpenseType}
        openInfo={() => setOpenInfo(true)}
      />
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "end",
          px: 2,
        }}
      ></Box>

      <ServerTable
        title="Team Incentive"
        columns={columns}
        rows={teamIncentiveData?.items || []}
        getRowId={(row) => row._id}
        rowCountState={teamIncentiveData?.totalItem}
        paginationModel={paginationModel}
        setPaginationModel={(newModel) => {
          updateSearchParams(setSearchParams, { page: newModel?.page });
          setPaginationModel(newModel);
        }}
        onRowSelectionModelChange={(newRowSelectionModel) => {
          setRowSelectionModel(newRowSelectionModel);
        }}
        rowSelectionModel={rowSelectionModel}
        onSearchChange={(v) => setSearchValue(v)}
        loading={isFetching}
        sx={{
          "& .new": {
            backgroundColor: "#b9d5ff91",
            color: "#1a3e72",
          },
          "& .assign": {
            backgroundColor: "#ff943975",
            color: "#1a3e72",
          },
        }}
        getRowClassName={(params) => {
          if (params.row.status === "new") {
            return "new";
          } else if (params.row.status === "assign") {
            return "assign";
          }
        }}
      />


        <Dialog
              open={openInfo}
              onClose={() => setOpenInfo(false)}
              aria-labelledby="alert-dialog-title"
              aria-describedby="alert-dialog-description"
            >
              <DialogTitle id="alert-dialog-title">
                {"Important Information"}
              </DialogTitle>
              <DialogContent>
                <DialogContentText id="alert-dialog-description">
                  <List>
                    <ListItem>
                      1. Team incentive will be calculated only after payment is
                      received for bookings, as it is highly dependent on individual
                      incentives and revenue.
                    </ListItem>
                    <ListItem>
                      2. Team incentives are applicable only if the team consists of
                      more than five members.
                    </ListItem>
                    <ListItem>
                      3. Agents are not eligible for team incentives.
                    </ListItem>
                  </List>
                </DialogContentText>
              </DialogContent>
              <DialogActions>
                <Button onClick={() => setOpenInfo(false)}>Close</Button>
              </DialogActions>
            </Dialog>
    </Box>
  );
};

const More = (params) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const { auth } = useSelector((state) => state.auth);
  const isSupSubAdmin = ["sup_admin", "sub_admin"].includes(auth?.role);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <MoreVert sx={{ cursor: "pointer" }} onClick={handleClick} />
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          "aria-labelledby": "basic-button",
        }}
      >
        <Link to={`/team-incentive/${params.row._id}`}>
          <MenuItem>View Details</MenuItem>
        </Link>
        {/* {isSupSubAdmin && (
          <Link
            to={{
              pathname: "/expense/add-expense",
              search: `?id=${params.row._id}`,
            }}
          >
            <MenuItem>Edit</MenuItem>
          </Link>
        )} */}
      </Menu>
    </>
  );
};

export default TeamInvoiceList;
