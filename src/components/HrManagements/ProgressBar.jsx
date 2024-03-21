
import { Box } from "@mui/material";
import React from "react";
import { PieChart, Pie,  Cell,ResponsiveContainer  } from "recharts";

const data = [
  { name: "A", value: 400 },
  { name: "B", value: 300 },
  { name: "C", value: 300 },
  { name: "D", value: 200 }
];
const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

export const Progreessbar = ()  =>{
  return (
    <ResponsiveContainer width="100%" height={100}>
    <PieChart>
      <Pie
        data={data}
        cx="10%"
        cy="60%"
        innerRadius={20}
        outerRadius={30}
        dataKey="value"
      >
        {data.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]}   />
          
        ))}
        
      </Pie>
      
      
    </PieChart>
    
    
  </ResponsiveContainer>
  
  );
}
