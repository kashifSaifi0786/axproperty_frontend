import React from "react";
import BasicSelect from "../BasicSelect";

const LeadDrop = ({ value, setValue }) => {
  const handleChange = (e) => {
    setValue(e.target.value);
    localStorage.setItem("leadType", e.target.value);
  };
  return (
    <BasicSelect
      name="type"
      label={"Type"}
      value={value}
      handleChange={handleChange}
      size="small"
      items={[
        { value: "lead", label: "Lead" },
        { value: "calling_data", label: "Calling Data" },
      ]}
    />
  );
};

export default LeadDrop;
