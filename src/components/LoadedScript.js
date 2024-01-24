import React from "react";
import { useJsApiLoader } from "@react-google-maps/api";

const libraries = ["places"];

const LoadedScript = ({ children }) => {
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: process.env.REACT_APP_MAP_KEY,
    libraries,
  });

  if (loadError) {
    return <div>Map cannot be loaded right now, sorry.</div>;
  }

  return isLoaded ? children : "Loading";
};

export default LoadedScript;
