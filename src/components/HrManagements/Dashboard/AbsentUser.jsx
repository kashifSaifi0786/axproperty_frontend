import { useEffect, useState } from "react";
import HrBasicTable from "../HrBasicTable";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { moreFooter } from "../../../pages/HRMS/Dashboard/Dashboard";
import { Link } from "react-router-dom";
import { userTypes } from "../../../utils/menuItems";

const columns1 = [
  {
    field: "name",
    headerName: "Employee Name",
    minWidth: 100,
    flex: 1,
  },
  {
    field: "role",
    headerName: "Role",
    valueGetter: (params) => userTypes[params?.row?.role],
    minWidth: 100,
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
const AbsentUser = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const getData = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.get(
        `${Apis.getAttendance}?search=absent&page=1&today=${true}`
      );
      setData(data?.data);
    } catch (err) {
      console.log("err absent", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    getData();
  }, []);
  return (
    <HrBasicTable
      columns={columns1}
      rows={data || []}
      showDateFilter={false}
      searchFilter={false}
      onlyHeader={false}
      title="Employees On Absent Todays"
      hideFooterPagination
      hideSearch
      exportHide
      getRowId={(row) => row._id}
      footer={() => moreFooter("/HrManagement/attendance")}
      paginationModel={{
        page: 0,
        pageSize: 10,
      }}
      loading={loading}
    />
  );
};

const More = (params) => {
  return (
    <Link
      to={`/HrManagement/attendenceDetails/${params.row._id}`}
      style={{ textDecoration: "none", color: "#FFC857" }}
    >
      View
    </Link>
  );
};

export default AbsentUser;
