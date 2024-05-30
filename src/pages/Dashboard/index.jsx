import { Grid } from "@mui/material";
import React from "react";
import Card from "../../components/Dashboard/Card";
import BasicTable from "../../components/BasicTable";
import { formatDate } from "../../utils/commonMethods";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { meetingStatus, statusObj } from "../../utils/menuItems";
import BookingsProgress from "../DashboardGraph/BookingsProgress";
import MeetingsProgress from "../DashboardGraph/MeetingsProgress";
import CommissionGraph from "../DashboardGraph/CommissionGraph";
import { useGetLeadDataQuery } from "../../store/services/newLeads";

const leadColumns = [
  {
    field: "clientName",
    headerName: "Client Name",
    minWidth: 120,
    flex: 1,
  },
  {
    field: "self",
    headerName: "Self",
    valueGetter: (params) => (params.row.self ? "yes" : "No"),
    minWidth: 120,
    flex: 1,
  },

  {
    field: "status",
    headerName: "Status",
    valueGetter: (params) => statusObj[params.row.status],
    minWidth: 120,
    flex: 1,
  },
];

const MeetingColumns = [
  {
    field: "clientName",
    headerName: "Client Name",
    valueGetter: (params) => params.row.lead?.clientName,
    minWidth: 100,
    flex: 1,
  },
  {
    field: "clientMobile",
    headerName: "Client Mobile",
    valueGetter: (params) => params.row.lead?.clientMobile,
    minWidth: 120,
    flex: 1,
  },
  {
    field: "productPitch",
    headerName: "Product Pitch",
    minWidth: 100,
    flex: 1,
  },

  {
    field: "meetingDate",
    headerName: "Meeting Date",
    valueGetter: (params) => formatDate(params.row.scheduleDate),
    minWidth: 120,
    flex: 1,
  },
  {
    field: "status",
    headerName: "Status",
    valueGetter: (params) => {
      const lastIndex = params.row.meetings?.length - 1;
      return meetingStatus[params.row.meetings[lastIndex]?.status];
    },
    minWidth: 120,
    flex: 1,
  },
];

const Dashboard = () => {
  // const { leads } = useSelector((state) => state.leads);
  const { meetings } = useSelector((state) => state.meetings);
  const { users } = useSelector((state) => state.users);
  const { data = [] } = useGetLeadDataQuery({ type: "lead" });
  const { bookings } = useSelector((state) => state.bookings);

  return (
    <Grid container rowSpacing={4} columnSpacing={2}>
      <Grid
        item
        xs={12}
        sx={{
          fontWeight: 900,
          fontSize: { xs: "1.5rem", md: "2.1rem" },
        }}
      >
        Dashboard
      </Grid>
      <Grid item xs={6} md={3}>
        <Link to="/leads">
          <Card title={"Leads"} count={data?.length || 0} />
        </Link>
      </Grid>
      <Grid item xs={6} md={3}>
        <Link to="/meetings">
          {" "}
          <Card title={"Meetings"} count={meetings?.length || 0} />
        </Link>
      </Grid>
      <Grid item xs={6} md={3}>
        <Link to="/bookings">
          {" "}
          <Card title={"Bookings"} count={bookings?.length || 0} />
        </Link>
      </Grid>
      <Grid item xs={6} md={3}>
        <Card title={"Employes"} count={users?.length || 0} />
      </Grid>

      <Grid item xs={12} md={6}>
        <Grid container rowSpacing={4} columnSpacing={2}>
          <Grid item xs={12} md={12}>
            <BookingsProgress />
          </Grid>
          <Grid item xs={12} md={12}>
            <MeetingsProgress />
          </Grid>
        </Grid>
      </Grid>
      <Grid item xs={12} md={6}>
        <CommissionGraph />
      </Grid>

      <Grid item xs={12} md={6}>
        <BasicTable
          title={"Leads"}
          columns={leadColumns}
          rows={data}
          exportHide={true}
          checkboxSelection={false}
          getRowId={(row) => row._id}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <BasicTable
          title={"Meetings"}
          columns={MeetingColumns}
          rows={meetings}
          checkboxSelection={false}
          exportHide={true}
          getRowId={(row) => row._id}
        />
      </Grid>
    </Grid>
  );
};

export default Dashboard;
