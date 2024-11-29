import { TextField, IconButton, Box } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import { useState, useEffect } from "react";

const CustomInputWithButtons = ({
  placeholder,
  title,
  value = [], // Default value as empty array
  onChange,
  name,
}) => {
  const [inputFields, setInputFields] = useState(
    value && value.length
      ? value.map((val) => ({ id: Date.now(), value: val }))
      : [{ id: Date.now(), value: "" }]
  );

  // Handle input change
  const handleInputChange = (id, event) => {
    const newInputFields = inputFields.map((field) => {
      if (field.id === id) {
        return { ...field, value: event.target.value };
      }
      return field;
    });
    setInputFields(newInputFields);

    // Trigger parent onChange
    const updatedValues = newInputFields.map((field) => field.value);
    onChange({ target: { name, value: updatedValues } });
  };

  const handleAddField = () => {
    setInputFields([...inputFields, { id: Date.now(), value: "" }]);
  };

  const handleDeleteField = (id) => {
    const updatedInputFields = inputFields.filter((field) => field.id !== id);
    setInputFields(updatedInputFields);

    // Trigger parent onChange
    const updatedValues = updatedInputFields.map((field) => field.value);
    onChange({ target: { name, value: updatedValues } });
  };

  return (
    <Box>
      {inputFields.map((field, index) => (
        <Box display="flex" alignItems="center" gap={1} key={field.id} mb={2}>
          <TextField
            label={title}
            placeholder={placeholder}
            variant="outlined"
            value={field.value}
            onChange={(event) => handleInputChange(field.id, event)}
            sx={{ width: 600 }}
          />

          {inputFields.length > 1 && (
            <IconButton
              color="secondary"
              onClick={() => handleDeleteField(field.id)}
              aria-label="delete"
              sx={{
                border: "1px solid black",
                borderRadius: "50%",
                ml: "50px",
              }}
            >
              <DeleteIcon style={{ color: "black" }} />
            </IconButton>
          )}

          {index === inputFields.length - 1 && (
            <IconButton
              color="primary"
              onClick={handleAddField}
              aria-label="add"
              sx={{
                border: "1px solid black", // Black border
                borderRadius: "50%", // Circular border
                ml: inputFields.length > 1 ? "0px" : "50px", // Conditional margin-left
              }}
            >
              <AddIcon style={{ color: "black" }} />
            </IconButton>
          )}
        </Box>
      ))}
    </Box>
  );
};

export default CustomInputWithButtons;

// import { TextField, IconButton, Box } from "@mui/material";
// import AddIcon from "@mui/icons-material/Add";
// import DeleteIcon from "@mui/icons-material/Delete";
// import { useState, useEffect } from "react";

// const CustomInputWithButtons = ({
//   placeholder,
//   title,
//   value = [], // Default value as empty array
//   onChange,
//   name,
//   id,
// }) => {
//   // Initialize inputFields as an array of strings, not objects, to prevent split errors
//   const [inputFields, setInputFields] = useState(() => {
//     if (value && value.length) {
//       return value.map((val) => ({ id: Date.now(), value: val }));
//     } else {
//       return [{ id: Date.now(), value: "" }];
//     }
//   });

//   // Handle input changes for each field
//   const handleInputChange = (fieldId, event) => {
//     const updatedValue = event.target.value;

//     // Only update the field value as a string
//     const newInputFields = inputFields.map((field) => {
//       if (field.id === fieldId) {
//         return { ...field, value: updatedValue };
//       }
//       return field;
//     });

//     setInputFields(newInputFields);

//     // Trigger parent onChange with updated array of values
//     const updatedValues = newInputFields.map((field) => field.value);
//     onChange({ target: { name, value: updatedValues } });
//   };

//   // Handle adding a new input field
//   const handleAddField = () => {
//     setInputFields([...inputFields, { id: Date.now(), value: "" }]);
//   };

//   // Handle deleting an input field
//   const handleDeleteField = (fieldId) => {
//     const updatedInputFields = inputFields.filter(
//       (field) => field.id !== fieldId
//     );
//     setInputFields(updatedInputFields);

//     // Trigger parent onChange with updated array of values
//     const updatedValues = updatedInputFields.map((field) => field.value);
//     onChange({ target: { name, value: updatedValues } });
//   };

//   return (
//     <Box>
//       {inputFields.map((field, index) => (
//         <Box display="flex" alignItems="center" gap={1} key={field.id} mb={2}>
//           <TextField
//             label={title}
//             placeholder={placeholder}
//             variant="outlined"
//             value={field.value}
//             onChange={(event) => handleInputChange(field.id, event)} // Corrected event handler
//             sx={{ width: 600 }}
//           />

//           {inputFields.length > 1 && (
//             <IconButton
//               color="secondary"
//               onClick={() => handleDeleteField(field.id)} // Delete specific field
//               aria-label="delete"
//               sx={{
//                 border: "1px solid black",
//                 borderRadius: "50%",
//                 ml: "50px",
//               }}
//             >
//               <DeleteIcon style={{ color: "black" }} />
//             </IconButton>
//           )}

//           {index === inputFields.length - 1 && (
//             <IconButton
//               color="primary"
//               onClick={handleAddField}
//               aria-label="add"
//               sx={{
//                 border: "1px solid black", // Black border
//                 borderRadius: "50%", // Circular border
//                 ml: inputFields.length > 1 ? "0px" : "50px", // Conditional margin-left
//               }}
//             >
//               <AddIcon style={{ color: "black" }} />
//             </IconButton>
//           )}
//         </Box>
//       ))}
//     </Box>
//   );
// };

// export default CustomInputWithButtons;
