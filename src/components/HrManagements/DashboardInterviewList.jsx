// import React, { useEffect, useState } from "react";
// import HrBasicTable from "./HrBasicTable";
// import { Link } from "react-router-dom";
// import { API_AXIOS } from "../../http/interceptor";
// import Apis from "../../utils/apis";
// import { columns } from "../../pages/HRMS/Leaves/AllLeaveList";

// const DashbordInterviewList = () => {
//   const [rowCountState, setRowCountState] = useState(0);
//   const [leaves, setLeave] = useState([]);
//   const [search, setSearch] = useState("");

//   useEffect(() => {
//     if (search?.length === 0) getAllLeaves();

//     const myTimeout =
//       search?.length > 0 &&
//       setTimeout(async () => {
//         await getAllLeaves();
//       }, 1000);
//     return () => {
//       clearTimeout(myTimeout);
//     };
//   }, [search]);

//   const getAllLeaves = async () => {
//     try {
//       const { data } = await API_AXIOS.get(`${Apis.hrmsLeave}`, {
//         params: {
//           page: 1,
//           search,
//         },
//       });
//       setLeave(data?.data);
//     } catch (error) {
//       console.error("Error fetching data:", error);
//     }
//   };
//   return (
//     <HrBasicTable
//       columns={columns}
//       rows={leaves}
//       showDateFilter={false}
//       onlyHeader={false}
//       title="Scheduled Interviews"
//       getRowId={(row) => row._id}
//       rowCountState={rowCountState}
//       exportHide
//       footer={() => moreFooter("/HrManagement/interview")}
//       handleSearchChange={setSearch}
//       paginationModel={{
//         page: 0,
//         pageSize: 10,
//       }}
//     />
//   );
// };

// export default DashbordInterviewList;

// const moreFooter = (link) => {
//   return (
//     <Link
//       style={{
//         textDecoration: "none",
//         background: "#FFC857",
//         color: "#fff",
//         padding: "3px 10px",
//         marginLeft: "auto",
//         borderRadius: 5,
//       }}
//       to={link}
//     >
//       More
//     </Link>
//   );
// };

import React, { useState } from "react";
import { Link } from "react-router-dom";
import InterviewTable from "./InterviewTable";

// Define static rows
const staticRows = [
  {
    id: 1,
    name: "John Doe",
    designation: "Software Engineer",
    interviewTime: "2025-06-01 10:00 AM",
    status: "Scheduled",
  },
  {
    id: 2,
    name: "Jane Smith",
    designation: "UI/UX Designer",
    interviewTime: "2025-06-02 11:30 AM",
    status: "Conducted",
  },
  {
    id: 3,
    name: "Michael Brown",
    designation: "QA Analyst",
    interviewTime: "2025-06-03 2:00 PM",
    status: "Rejected",
  },
];

// Define columns for the table
const staticColumns = [
  { field: "name", headerName: "Candidate Name", flex: 1 },
  { field: "designation", headerName: "Designation", flex: 1 },
  { field: "interviewTime", headerName: "Interview Time", flex: 1 },
  { field: "status", headerName: "Status", flex: 1 },
];

const DashboardInterviewList = () => {
  const [search, setSearch] = useState("");

  // Filter rows by search (optional)
  const filteredRows = staticRows.filter(
    (row) =>
      row.name.toLowerCase().includes(search.toLowerCase()) ||
      row.designation.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <InterviewTable
      columns={staticColumns}
      rows={filteredRows}
      showDateFilter={false}
      onlyHeader={false}
      title="Scheduled Interviews"
      getRowId={(row) => row.id}
      rowCountState={filteredRows.length}
      exportHide
      footer={() => moreFooter("/HrManagement/interview")}
      handleSearchChange={setSearch}
      paginationModel={{
        page: 0,
        pageSize: 10,
      }}
    />
  );
};

export default DashboardInterviewList;

const moreFooter = (link) => {
  return (
    <Link
      style={{
        textDecoration: "none",
        background: "#FFC857",
        color: "#fff",
        padding: "3px 10px",
        marginLeft: "auto",
        borderRadius: 5,
      }}
      to={link}
    >
      More
    </Link>
  );
};
