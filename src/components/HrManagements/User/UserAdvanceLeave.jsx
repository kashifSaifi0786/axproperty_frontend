import { Close } from "@mui/icons-material";
import { Box, Button, TextField } from "@mui/material";
import React, { useState } from "react";
import { CustomBottom } from "../CustomBottom";
import { toast } from "react-toastify";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";

const UserAdvanceLeave = ({ handleClose, id, setUser }) => {
  const [advanceLeaves, setAdvanceLeaves] = useState();
  const [loading, setLoading] = useState();

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.post(`${Apis.setAdvanceLeaves}/${id}`, {
        advanceLeaves,
      });

      toast.success(data?.message);
      if (setUser) {
        setUser((prevState) => ({
          ...prevState,
          advanceLeaves: data?.data?.advanceLeaves,
        }));
      }

      if (handleClose) handleClose();
    } catch (err) {
      console.log("advance leaves allot", err);
      toast.error(err?.response?.data);
    }
    setLoading(false);
  };

  return (
    <Box
      display={"flex"}
      flexDirection={"column"}
      gap={2}
      maxWidth={400}
      mx={"auto"}
    >
      <TextField
        size="small"
        type="number"
        placeholder="Number of Advance Leaves"
        onChange={(e) => setAdvanceLeaves(e.target.value)}
      />
      <CustomBottom
        onClick={handleSubmit}
        variant="contained"
        color="custom"
        style={{ mx: "auto" }}
        loading={loading}
      >
        Save
      </CustomBottom>
    </Box>
  );
};

export default UserAdvanceLeave;
