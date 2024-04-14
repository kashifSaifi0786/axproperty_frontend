import { Box, Button, TextField } from "@mui/material";
import React, { useCallback, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { API_AXIOS } from "../../http/interceptor";
import Apis from "../../utils/apis";
import { getDeveloper } from "../../store/reducers/developer";
import LoadButton from "../../components/LoadButton";
import { Formik } from "formik";
import MapAuto from "../../components/MapAuto";
import Map from "../../components/Map";

const AddDeveloper = ({ id, handleClose }) => {
  const [values, setValues] = useState({
    name: "",
    location: "",
    coordinates: { lat: null, lng: null },
  });
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  return (
    <Formik
      initialValues={values}
      onSubmit={async (values) => {
        if (!values.name) return;
        setLoading(true);
        try {
          if (id) {
            await API_AXIOS.post(`${Apis.developerUpdateById}/${id}`, values);
          } else {
            await API_AXIOS.post(Apis.developer, values);
          }

          dispatch(getDeveloper());
          handleClose();
        } catch (err) {
          toast.error(err?.response?.data);
        }
        setLoading(false);
      }}
    >
      {({ values, handleChange, setFieldValue, handleSubmit }) => (
        <form onSubmit={handleSubmit}>
          <Box sx={{ minWidth: 350, maxWidth: 400 }}>
            <TextField
              value={values.name}
              onChange={handleChange}
              label="Developers Name"
              fullWidth
              name="name"
              size="small"
              sx={{ mt: 1 }}
            />

            <Box sx={{ my: 1 }}>
              <MapAuto
                location={values.location}
                setCoordinates={setFieldValue}
                setLocation={setFieldValue}
              />
            </Box>

            <Map coordinates={values.coordinates} height={"250px"} />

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
                variant="contained"
                color="custom"
                type="submit"
              >
                Submit
              </LoadButton>
            </Box>
          </Box>
        </form>
      )}
    </Formik>
  );
};

export default AddDeveloper;
