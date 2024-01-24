import React, { useEffect, useState } from "react";
import PlacesAutocomplete, {
  geocodeByAddress,
  getLatLng,
} from "react-places-autocomplete";
import LoadedScript from "./LoadedScript";
import { TextField } from "@mui/material";

const MapAuto = ({ setCoordinates, setLocation, location }) => {
  const [address, setAddress] = useState("");

  useEffect(() => {
    if (location) {
      setAddress(location);
    }
  }, [location]);

  const handleSelect = async (selectedAddress) => {
    try {
      const results = await geocodeByAddress(selectedAddress);
      const latLng = await getLatLng(results[0]);

      setAddress(selectedAddress);
      setLocation("location", selectedAddress);
      setCoordinates("coordinates", latLng);
    } catch (error) {
      console.error("Error fetching location details:", error);
    }
  };

  return (
    <LoadedScript>
      <PlacesAutocomplete
        value={address}
        onChange={(value) => setAddress(value)}
        onSelect={handleSelect}
      >
        {({ getInputProps, suggestions, getSuggestionItemProps, loading }) => (
          <div>
            <TextField
              {...getInputProps({
                placeholder: "Search for a location...",
                className: "location-search-input",
                size: "small",
                fullWidth: true,
              })}
            />
            <div className="autocomplete-dropdown-container">
              {loading && <div>Loading...</div>}
              {suggestions.map((suggestion) => {
                const style = {
                  backgroundColor: suggestion.active ? "#41b6e6" : "#fff",
                };
                return (
                  <div
                    key={suggestion?.placeId}
                    {...getSuggestionItemProps(suggestion, {
                      style,
                    })}
                  >
                    {suggestion.description}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </PlacesAutocomplete>
    </LoadedScript>
  );
};

export default MapAuto;
