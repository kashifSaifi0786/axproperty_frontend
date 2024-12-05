import React, { useState } from "react";
import BasicDialog from "../BasicDialog";
import { Box, Button, TextField } from "@mui/material";
import ConfirmDialog from "../ConfirmDialog";
import LoadButton from "../LoadButton";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";

const AddNotes = ({ isOpen, handleClose, refetch, id }) => {
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (note) {
        // Add note logic here
        const { data } = await API_AXIOS.post(`${Apis.addNote}/${id}`, {
          note,
        });

        toast.success(data.message || "Note added");
        refetch();
        handleClose();
      } else {
        alert("Note cannot be empty!");
      }
    } catch (err) {
      toast.error(err.message || err.response.message);
    }
    setLoading(false);
  };

  return (
    <BasicDialog open={isOpen} title={"Add Note"} handleClose={handleClose}>
      <Box>
        <TextField
          size="small"
          placeholder="Note..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <Box>
          <LoadButton
            color="custom"
            variant="contained"
            size="small"
            sx={{ mt: 1 }}
            onClick={handleSubmit}
            loading={loading}
          >
            Add
          </LoadButton>
        </Box>
      </Box>
    </BasicDialog>
  );
};

export default AddNotes;
