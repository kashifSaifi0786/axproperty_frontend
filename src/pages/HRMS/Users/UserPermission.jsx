import React from "react";
import { Box, CircularProgress, Container } from "@mui/material";
import { useParams } from "react-router-dom";
import { useGetUserPermissionQuery } from "../../../store/services/user";
import { BackBox } from "../../../components/HrManagements/BackBox";
import PermissionList from "./PermissionList";
import CreatePermission from "./CreatePermission";

const PermissionManager = () => {
  const { id } = useParams();
  const { data, isLoading, refetch } = useGetUserPermissionQuery(id);

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container>
      <BackBox />
      {!data ? (
        <CreatePermission onSubmit={refetch} userId={id} />
      ) : (
        <PermissionList onSubmit={refetch} data={data} id={data?._id} />
      )}
    </Container>
  );
};

export default PermissionManager;
