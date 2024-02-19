import { Box, Button, TextField } from "@mui/material";
import React, { useCallback, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { getDeveloper } from "../../store/reducers/developer";
import LoadButton from "../../components/LoadButton";

const AddDeveloper = ({ id, handleClose }) => {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const handleSubmit = useCallback(async () => {
    if (!name) return;
    setLoading(true);
    try {
      if (id) {
        await API_AXIOS.post(`${Apis.developerUpdateById}/${id}`, { name });
      } else {
        await API_AXIOS.post(Apis.developer, { name });
      }

      dispatch(getDeveloper());
      handleClose();
    } catch (err) {
      toast.error(err?.response?.data);
    }
    setLoading(false);
  }, [name, dispatch, handleClose, id]);

  return (
    <div>
      <TextField
        value={name}
        onChange={(e) => setName(e.target.value)}
        label="Developers Name"
        fullWidth
        name="clientEmail"
        size="small"
        sx={{ mt: 1 }}
      />

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mt: 2,
        }}
      >
        <Button onClick={handleClose} variant="contained" color="primary">
          Back
        </Button>
        <LoadButton
          loading={loading}
          onClick={handleSubmit}
          variant="contained"
          color="custom"
        >
          Submit
        </LoadButton>
      </Box>
    </div>
  );
};

export default AddDeveloper;
