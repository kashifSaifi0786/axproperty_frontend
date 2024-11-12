import React, { useEffect, useMemo, useState } from "react";
import DropDown from "../../components/DropDown";
import { Box, debounce } from "@mui/material";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";

const SelectProject = ({ onChange }) => {
  const [project, setProject] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getProjects();
  }, [page, inputValue]);

  const debouncedHandleInputChange = useMemo(
    () =>
      debounce((newValue) => {
        setInputValue(newValue);
        setPage(1);
        setRows([]);
        setHasMore(true);
      }, 1000),
    []
  );

  const getProjects = async () => {
    if (!hasMore) return;
    setLoading(true);
    try {
      const { data } = await API_AXIOS.get(`${Apis.project}`, {
        params: {
          page,
        },
      });
      if (page === 1) {
        setRows(data.data);
      } else {
        setRows((prev) => [...prev, ...data.data]);
      }
      setHasMore(page < data.pagination.totalPage);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    setLoading(false);
  };

  const handleInputChange = (newValue) => {
    debouncedHandleInputChange(newValue);
  };

  const handleMenuScrollToBottom = () => {
    if (hasMore && !loading) {
      setPage((prev) => prev + 1);
    }
  };

  console.log(project);
  return (
    <Box sx={{ minWidth: 250 }}>
      <DropDown
        name="project"
        value={project}
        placeholder="Projects"
        options={rows || []}
        onInputChange={handleInputChange}
        onMenuScrollToBottom={() => handleMenuScrollToBottom()}
        isLoading={loading}
        onChange={(v) => {
          if (onChange) onChange(v?._id);
        }}
        getOptionLabel={(option) => option?.projectName || ""}
        getOptionValue={(option) => option?._id}
      />
    </Box>
  );
};

export default SelectProject;
