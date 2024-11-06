import React from "react";
import Header from "./Header";
import { Box, Typography } from "@mui/material";

const About = () => {
  return (
    <div>
      <Header />
      <Box>
        <Typography
          fontSize={'25px'}
          fontWeight={'bold'}
          bgcolor={"#FFC857"}
          color={"#fff"}
          gutterBottom
          textAlign={"center"}
          py={3}
        >
          CRM AX-Property
        </Typography>
        <Box textAlign="center" sx={{ py: 4, mx: 2 }}>
          <Typography variant="h5" color="textSecondary">
            Empowering Real Estate Professionals with Advanced CRM and AI-Driven
            Solutions
          </Typography>
          <Typography sx={{ py: 4 }} variant="h6">
            At <b>CRM AX-Property</b>, we are dedicated to providing innovative
            technology solutions that empower real estate professionals to
            streamline operations, enhance client engagement, and achieve
            growth. As a technology provider, we specialize in integrating
            AI-driven tools designed to support the unique needs of the real
            estate industry.
          </Typography>
          <Typography variant="h5" fontWeight={"bold"}>
            Our Mission
          </Typography>
          <Typography sx={{ py: 4 }} variant="h6">
            Our mission is to equip real estate businesses with the tools they
            need to succeed in a fast-paced, competitive market. Through a blend
            of advanced technology, data-driven insights, and automation, we
            enable our clients to improve lead management, optimize workflows,
            and deliver a seamless experience for their customers.
          </Typography>
        </Box>
      </Box>
    </div>
  );
};

export default About;
