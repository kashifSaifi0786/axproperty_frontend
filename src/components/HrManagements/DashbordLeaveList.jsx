import React, { useEffect, useState } from "react";
import HrBasicTable from "./HrBasicTable";
import { Link } from "react-router-dom";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { columns } from "../../pages/HRMS/Leaves/AllLeaveList";

const DashbordLeaveList = () => {
  const [rowCountState, setRowCountState] = useState(0);
  const [leaves, setLeave] = useState([]);

  useEffect(() => {
    const getAllLeaves = async () => {
      try {
        const { data } = await API_AXIOS.get(`${Apis.hrmsLeave}?page=1`);
        setLeave(data?.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    getAllLeaves();
  }, []);
  return (
    <HrBasicTable
      columns={columns}
      rows={leaves}
      showDateFilter={false}
      onlyHeader={false}
      title="Leave List"
      getRowId={(row) => row._id}
      rowCountState={rowCountState}
      footer={() => moreFooter("/HrManagement/leaves")}
      paginationModel={{
        page: 0,
        pageSize: 10,
      }}
    />
  );
};

export default DashbordLeaveList;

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
