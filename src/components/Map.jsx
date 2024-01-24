import React from "react";
import { GoogleMap, Marker } from "@react-google-maps/api";
import LoadedScript from "./LoadedScript";

const center = {
  lat: 28.745,
  lng: 77.523,
};

function MyComponent({ coordinates, width = "100%", height = "400px" }) {
  return (
    <LoadedScript>
      <GoogleMap
        mapContainerStyle={{ width, height }}
        center={coordinates?.lat ? coordinates : center}
        zoom={15}
      >
        {/* Child components, such as markers, info windows, etc. */}
        {coordinates?.lat && coordinates?.lng && (
          <Marker position={coordinates} />
        )}
      </GoogleMap>
    </LoadedScript>
  );
}

export default React.memo(({ coordinates, height, width }) =>
  MyComponent({ coordinates, height, width })
);
