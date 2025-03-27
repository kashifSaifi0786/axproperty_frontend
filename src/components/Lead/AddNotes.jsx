import React, { useEffect, useState } from "react";
import BasicDialog from "../BasicDialog";
import { Box, TextField } from "@mui/material";
import LoadButton from "../LoadButton";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { toast } from "react-toastify";

const AddNotes = ({
  isOpen,
  handleClose,
  refetch,
  id,
  selectedNote,
  editNote,
}) => {
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (note) {
        if (editNote) {
          const { data } = await API_AXIOS.put(
            `${Apis.editNote}/${id}/${selectedNote._id}`,
            {
              note,
            }
          );
          toast.success(data?.message || "Note updated successfully");
          setNote("");
        } else {
          const { data } = await API_AXIOS.post(`${Apis.addNote}/${id}`, {
            note,
          });
          toast.success(data?.message || "Note added successfully");
          setNote("");
        }

        refetch();
        handleClose();
      } else {
        alert("Note cannot be empty!");
      }
    } catch (err) {
      toast.error(err.message || err.response?.message || "An error occurred");
    }
    setLoading(false);
  };

  useEffect(() => {
    if (editNote) {
      setNote(selectedNote?.note);
    } else {
      setNote("");
    }
  }, [editNote]);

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
            {editNote ? "Update" : "Add"}
          </LoadButton>
        </Box>
      </Box>
    </BasicDialog>
  );
};

export default AddNotes;
