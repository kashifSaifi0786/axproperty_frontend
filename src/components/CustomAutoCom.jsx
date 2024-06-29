// import { Autocomplete, TextField } from "@mui/material";
// import React, { useState } from "react";

// const CustomAutoCom = ({
//   options,
//   label,
//   value = [],
//   optionLabel,
//   placeholder,
//   fullWidth,
//   onChange,
// }) => {
//   const [initialValue, setValue] = useState(value);

//   const handleChange = (event, newValue) => {
//     setValue(newValue);
//     onChange(newValue);
//   };

//   return (
//     <Autocomplete
//       multiple
//       id="tags-outlined"
//       options={options}
//       value={initialValue}
//       onChange={handleChange}
//       size="small"
//       fullWidth={fullWidth}
//       // getOptionLabel={(option) => option[optionLabel]}
//       filterSelectedOptions
//       renderOption={(props, option) => (
//         <li {...props} key={option._id}>
//           {console.log(option)}
//           {option.name}
//         </li>
//       )}
//       renderInput={(params) => (
//         <TextField {...params} label={label} placeholder={placeholder} />
//       )}
//     />
//   );
// };

// export default CustomAutoCom;

import React, { useCallback, useEffect, useRef, useState } from "react";
import TextField from "@mui/material/TextField";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Box from "@mui/material/Box";
import { Button, Chip } from "@mui/material";

const CustomAutocomplete = ({
  options = [],
  title,
  value,
  onOptionSelect,
  onSearchChange,
  id,
  label,
  secondaryLabel = undefined,
  size = "small",
  keyValue = "_id",
  hasNextPage = false,
  onLoadMore,
  onPageChange,
  isFetching,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedValue, setSelectedValue] = useState(null);
  const [show, setShow] = useState(false);
  const containerRef = useRef(null);
  const observer = useRef();

  useEffect(() => {
    if (value && value[keyValue]) {
      setSelectedValue(value);
    }
  }, [value]);

  const lastElementRef = useCallback(
    (node) => {
      if (isFetching) return; // Do not observe if fetching
      if (observer.current) observer.current.disconnect(); // Disconnect previous observer
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          onLoadMore();
        }
      });
      if (node) observer.current.observe(node);
    },
    [onLoadMore]
  );

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setShow(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      if (observer.current) {
        observer.current.disconnect();
      }
    };
  }, []);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
    if (onSearchChange) {
      onSearchChange(event.target.value);
    }
  };

  const handleOptionClick = (option) => {
    setSelectedValue(option);
    setSearchTerm(option.label);
    if (onOptionSelect) {
      onOptionSelect(option);
    }
    setShow(false);
  };

  const handleDelete = () => {
    setSelectedValue(null);
    setSearchTerm("");
    if (onOptionSelect) {
      onOptionSelect(null);
    }
  };

  const handlePageChange = () => {
    if (onPageChange) {
      onPageChange();
    }
  };

  return (
    <Box sx={{ width: "100%", position: "relative" }} ref={containerRef}>
      <TextField
        label={title}
        // placeholder="title"
        value={searchTerm || ""}
        onChange={handleSearchChange}
        onFocus={() => setShow(true)}
        size={size}
        autoComplete="off"
        fullWidth
      />
      {show && options.length > 0 && (
        <List
          sx={{
            border: "1px solid #ccc",
            zIndex: 1000,
            borderRadius: 2,
            marginTop: 1,
            maxHeight: 200,
            overflowY: "auto",
            width: "100%",
            position: "absolute",
            background: "#fff",
          }}
        >
          {show &&
            options.map((option, index) => (
              <ListItem
                key={option[keyValue]}
                onClick={() => handleOptionClick(option)}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  cursor: "pointer",
                  // bgcolor: "red",
                }}
                ref={
                  index === options.length - 1 && hasNextPage
                    ? lastElementRef
                    : null
                }
              >
                <Box>{option[label]}</Box>
                {secondaryLabel && (
                  <Box sx={{ fontSize: "12px", color: "gray" }}>
                    {option[secondaryLabel]}
                  </Box>
                )}
              </ListItem>
            ))}
        </List>
      )}
      {selectedValue && (
        <Chip
          label={`${selectedValue[label]} ${
            selectedValue[secondaryLabel] ?? ""
          }`}
          onDelete={handleDelete}
          sx={{ mt: 1 }}
        />
        // <Box mt={2}>Selected User: {selectedValue[label]} </Box>
      )}
    </Box>
  );
};

export default CustomAutocomplete;
