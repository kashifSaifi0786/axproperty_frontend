import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Switch,
  Grid,
  Tooltip,
  IconButton,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import { ExpandMore, InfoOutlined } from "@mui/icons-material";
import { CustomBox } from "../../../components/HrManagements/CustomBox";
import { CustomBottom } from "../../../components/HrManagements/CustomBottom";
import { useTheme } from "@emotion/react";
import { API_AXIOS } from "../../../http/interceptor";
import Apis from "../../../utils/apis";
import { toast } from "react-toastify";

const PermissionList = ({ data, onSubmit, id }) => {
  const theme = useTheme();
  const [permissions, setPermissions] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (data) {
      setPermissions(data?.permissions);
    }
  }, [data]);

  const handleToggle = (module, permissionKey) => {
    setPermissions((prev) => ({
      ...prev,
      [module]: {
        ...prev[module],
        [permissionKey]: {
          ...prev[module][permissionKey],
          value: !prev[module][permissionKey].value,
        },
      },
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const { data } = await API_AXIOS.post(Apis.updatePermission, {
        _id: id,
        permissions,
      });
      toast.success(data.message);
      if (onSubmit) onSubmit();
    } catch (err) {
      console.log(err);
      toast.error(err?.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  if (!permissions || Object.keys(permissions).length === 0) {
    return <Typography>No permissions found.</Typography>;
  }

  return (
    <CustomBox p={3}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 4,
        }}
      >
        <Typography
          sx={{
            fontWeight: "bold",
            fontSize: "1.5rem",
          }}
        >
          Rights & Permissions
        </Typography>
        <CustomBottom loading={loading} color={"custom"} onClick={handleSubmit}>
          Save
        </CustomBottom>
      </Box>
      {Object.entries(permissions).map(([moduleName, group]) => (
        <Accordion key={moduleName}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            <Typography component="span" color={theme.palette.custom.second}>
              {moduleName}
            </Typography>
          </AccordionSummary>

          <AccordionDetails>
            {/* <Paper variant="outlined" sx={{ p: 2 }}> */}
            <Grid container spacing={2}>
              {Object.entries(group).map(
                ([key, { value, description, label }]) => (
                  <Grid
                    item
                    xs={12}
                    // md={6}
                    key={key}
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                  >
                    <Box display="flex" alignItems="center">
                      <Typography variant="body1" mr={1}>
                        {label}
                      </Typography>
                      <Tooltip title={description} arrow placement="top">
                        <IconButton size="small">
                          <InfoOutlined fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>

                    <Switch
                      checked={value}
                      onChange={() => handleToggle(moduleName, key)}
                      color="custom"
                    />
                  </Grid>
                )
              )}
            </Grid>
            {/* </Paper> */}
          </AccordionDetails>
        </Accordion>
      ))}
    </CustomBox>
  );
};

export default React.memo(PermissionList);
