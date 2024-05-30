import React from "react";
import BasicSelect from "../BasicSelect";
import { useSearchParams } from "react-router-dom";

const LeadDrop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const handleChange = (e) => {
    setSearchParams({ type: e.target.value });
  };
  return (
    <BasicSelect
      name="type"
      label={"Type"}
      value={searchParams.get('type')}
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
