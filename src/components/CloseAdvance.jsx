import React, { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import LoadButton from "./LoadButton";
import { closeQuery } from "../utils/commonMethods";

const CloseAdvance = () => {
  const dispatch = useDispatch();
  const { exist } = useSelector((state) => state.query);

  const handleQueryClose = useCallback(() => {
    closeQuery(dispatch);
  }, [dispatch]);

  if (!exist) return null;

  return (
    <LoadButton variant="contained" color="custom" onClick={handleQueryClose}>
      Close Advance
    </LoadButton>
  );
};

export default CloseAdvance;
