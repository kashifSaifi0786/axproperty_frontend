import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  CircularProgress,
  debounce,
} from "@mui/material";
import Autocomplete from "@mui/material/Autocomplete";
import { API_AXIOS } from "../http/interceptor";

export default function PaginatedSearch({
  placeholder,
  containerStyle,
  width,
  label,
  onChange,
  initialValue,
  getOptionLabel,
  isMulti = false,
  error,
  isDisabled = false,
  noOfLines = 0.5,
  api,
  apiParams = {},
  compareKey = "_id",
  getKey = "_id",
  finalValue,
  props,
}) {
  // Ensure that value is never undefined, if it is, use an empty array or null for multi or single select respectively
  //   const actualValue = isMulti ? initialValue || [] : initialValue || null;
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [inputValue, setInputValue] = React.useState("");
  const [value, setValue] = useState(() =>
    isMulti ? initialValue || [] : initialValue || null
  );

  const handleMenuScrollToBottom = () => {
    if (hasMore && !loading) {
      setPage((prev) => prev + 1);
    }
  };

  const handleInputChange = (newValue) => {
    debouncedHandleInputChange(newValue);
  };

  const debouncedHandleInputChange = useMemo(
    () =>
      debounce((newValue) => {
        setInputValue(newValue);
        setPage(1);
        setRows([]);
        setHasMore(true);
      }, 1000),
    []
  );
  const getData = async () => {
    if (!hasMore) return;
    setLoading(true);
    try {
      const { data } = await API_AXIOS.get(api, {
        params: {
          ...apiParams,
          page,
          search: inputValue,
        },
      });
      console.log("data", data);
      if (page === 1) {
        setRows(data.data);
      } else {
        setRows((prev) => [...prev, ...data.data]);
      }
      setHasMore(page < data.pagination.totalPage);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = useCallback((value) => {
    setValue(value);

    if (Array.isArray(value) && value) {
      if (finalValue) finalValue(value.map((ob) => ob[getKey]));
    } else {
      finalValue(value[getKey]);
    }
  }, []);

  useEffect(() => {
    getData();
  }, [page, inputValue, hasMore]);

  return (
    <Box width={width || "100%"} style={containerStyle}>
      {label && (
        <Typography marginBottom={2} fontWeight="500" fontSize={16}>
          {label}
        </Typography>
      )}

      <Autocomplete
        label={label}
        multiple={isMulti}
        options={rows || []}
        getOptionLabel={(option) => getOptionLabel(option)}
        value={value}
        onInputChange={(event, newInputValue) =>
          handleInputChange(newInputValue)
        }
        onChange={(event, newValue) => handleChange(newValue)}
        disableClearable={!isMulti}
        disabled={isDisabled}
        loading={loading}
        //equality checker
        isOptionEqualToValue={(op, v) => {
          return op[compareKey] === v[compareKey];
        }}
        ListboxProps={{
          style: {
            maxHeight: "300px",
            overflow: "auto",
          },
          onScroll: (event) => {
            const listboxNode = event.currentTarget;
            if (
              listboxNode.scrollHeight - listboxNode.scrollTop ===
              listboxNode.clientHeight
            ) {
              // If scroll reaches the bottom, trigger the function to load more items
              handleMenuScrollToBottom();
            }
          },
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            placeholder={
              isMulti
                ? value?.length === 0
                  ? placeholder || label || "Search and select..."
                  : ""
                : placeholder || "Select Responsible Person"
            }
            variant="outlined"
            InputProps={{
              ...params.InputProps,
              endAdornment: (
                <>
                  {loading ? (
                    <CircularProgress color="inherit" size={20} />
                  ) : null}
                  {params.InputProps.endAdornment}
                </>
              ),
            }}
            inputProps={{
              ...params.inputProps,
              style: { maxHeight: `${noOfLines * 20}px`, overflow: "hidden" },
            }}
            error={!!error} // Show an error state if needed
            helperText={error} // Display the error message if there's an error
          />
        )}
        {...props}
      />
    </Box>
  );
}
