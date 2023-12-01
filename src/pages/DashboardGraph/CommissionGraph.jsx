import React, { useState } from 'react'
import { Box, Typography } from '@mui/material'
import BasicSelect from '../../components/BasicSelect'
import { BarChart } from '@mui/x-charts/BarChart';


const CommissionGraph = () => {

    const [selectedValue, setSelectedValue] = useState("");

    const commission = [
        { value: "Monthly", label: "Monthly" },
        { value: "Weekly", label: "Weekly" },
        { value: "Yearly", label: "Yearly" },
    ];

    const handleSelectChange = (event) => {
        setSelectedValue(event.target.value);
    };


    return (
        <>
            <Box sx={{bgcolor: "#FCFAFA",  boxShadow: 3, p: {xs: "1rem 1rem", sm: "2rem 2rem"}, borderRadius: "11.7px" }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", textAlign: "center" }}>
                    <Typography sx={{ fontSize: { xs: "20px", sm: "28px" }, fontWeight: 700, lineHeight: "38px", color: "#202020" }}>Commission</Typography>
                    <BasicSelect
                        name="Monthly"
                        label={"Monthly"}
                        handleChange={handleSelectChange}
                        size="small"
                        value={selectedValue}
                        items={commission}
                    />
                </Box>
                <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
                    <Box sx={{ display: "flex", gap: 1 }}>
                        <Typography sx={{fontSize: {xs: "12px", sm: "16px"},  color: "#000000" }}>Last Week </Typography>
                        <Typography sx={{fontSize: {xs: "12px", sm: "16px"}, color: "#37D159" }}>$563,443</Typography>
                    </Box>
                    <Box sx={{ display: "flex", gap: 1 }}>
                        <Typography sx={{fontSize: {xs: "12px", sm: "16px"},  color: "#000000" }}>$557,235.31 </Typography>
                        <Typography sx={{fontSize: {xs: "12px", sm: "16px"}, color: "#37D159" }}>7%</Typography>
                    </Box>
                </Box>
                <Box   >
                    <BarChart
                        xAxis={[{
                            scaleType: 'band', data: ["Jan", "Feb", "Mar", "Apr",
                                "May", "Jun", "Jul", "Aug",
                                "Sep", "Oct", "Nov", "Dec"]
                        }]}
                        series={[{ data: [4, 8, 3, 4, 6, 2, 2, 5, 1, 5, 8, 12], color: "#363062" }]}
                        // width={570}
                        height={473}
                    />
                </Box>

            </Box>
        </>
    )
}

export default CommissionGraph