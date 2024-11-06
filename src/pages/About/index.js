import React from "react";
import Header from "./Header";
import { Box, List, ListItem, Typography } from "@mui/material";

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
          px={2}
        >
          About AX Property
        </Typography>
        
        <Box sx={{ py: 4, mx: 2 }} textAlign="left" px={3}> 
          <Typography variant="h5" fontWeight={"bold"}>
            Connecting You with Your Dream Properties in Dubai
          </Typography>
          <Typography sx={{ py: 4 }} variant="h6">
            AX Property is a Dubai-based real estate company dedicated to helping clients find and secure their ideal properties. We specialize in residential and commercial property transactions, offering a full range of services to buyers, sellers, and investors. With our deep knowledge of the Dubai real estate market and a commitment to excellence, we provide tailored solutions to meet each client’s unique needs.
          </Typography>

          <Typography variant="h5" fontWeight={"bold"}>
            Our Custom-Built CRM System
          </Typography>
          <Typography sx={{ py: 4 }} variant="h6">
            To enhance our service efficiency and ensure seamless client interactions, we have developed a proprietary Customer Relationship Management (CRM) system. This CRM is specifically tailored to the needs of our real estate business, enabling us to manage property listings, track client inquiries, and streamline our internal processes. By centralizing client data and inquiries in one place, our CRM system ensures that our team can provide prompt and personalized service to all clients.
          </Typography>

          <Typography variant="h5" fontWeight={"bold"}>
            Integrating Meta Lead Data to Improve Client Experience
          </Typography>
          <Typography sx={{ py: 4 }} variant="h6">
            As part of our commitment to delivering exceptional service, AX Property aims to integrate Meta’s lead retrieval functionality into our CRM. This integration allows us to efficiently access and manage lead data generated from Meta’s platforms (Facebook and Instagram), ensuring that our team can quickly respond to client inquiries and provide relevant property information. By utilizing Meta’s tools, we can enhance our ability to connect with clients and deliver a superior customer experience.
          </Typography>

          <Typography variant="h5" fontWeight={"bold"}>
            Responsible Data Management and Security
          </Typography>
          <Typography sx={{ py: 4 }} variant="h6">
            AX Property takes data privacy and security seriously. Our CRM system adheres to strict data management practices, ensuring that all client information is handled responsibly and securely. We only access lead data to facilitate timely and relevant responses to client inquiries. Any data obtained from Meta’s platforms is used solely for client interaction and lead management purposes, in compliance with data protection regulations.
          </Typography>

          <Typography variant="h5" fontWeight={"bold"}>
            Why Choose AX Property
          </Typography>
          <List sx={{ pl: 3, py: 2 }}> 
            <ListItem>
              <Typography variant="h6">
                <b>Local Expertise:</b> Our team has extensive knowledge of Dubai’s real estate market, allowing us to offer insights and recommendations tailored to client needs.
              </Typography>
            </ListItem>
            <ListItem>
              <Typography variant="h6">
                <b>Efficient Lead Management:</b> Through our custom CRM and integration with Meta, we can manage leads effectively, ensuring that client inquiries are followed up promptly.
              </Typography>
            </ListItem>
            <ListItem>
              <Typography variant="h6">
                <b>Transparency and Integrity:</b> We are committed to transparent transactions, building long-term relationships based on trust and reliability.
              </Typography>
            </ListItem>
            <ListItem>
              <Typography variant="h6">
                <b>Comprehensive Real Estate Services:</b> From property sales and rentals to investment consulting, AX Property provides a full suite of real estate services.
              </Typography>
            </ListItem>
          </List>

          <Typography variant="h5" fontWeight={"bold"}>
            Our Services
          </Typography>
          <Typography sx={{ py: 2 }} variant="h6">
            At AX Property, we offer a wide range of real estate services, including:
            </Typography>
          <List sx={{ pl: 3 }}>  
            <ListItem>
              <Typography variant="h6">
                <b>Property Sales and Purchases:</b> Assisting clients in buying and selling properties across Dubai.
              </Typography>
            </ListItem>
            <ListItem>
              <Typography variant="h6">
                <b>Leasing and Rentals:</b> Supporting tenants and landlords with lease agreements, property showings, and management.
              </Typography>
            </ListItem>
            <ListItem>
              <Typography variant="h6">
                <b>Investment Advisory:</b> Providing expert guidance to investors seeking opportunities in Dubai’s growing real estate sector.
              </Typography>
            </ListItem>
            <ListItem>
              <Typography variant="h6">
                <b>Property Management:</b> Offering comprehensive property management solutions to optimize rental yields and manage tenant relationships.
              </Typography>
            </ListItem>
          </List>

          <Typography variant="h5" fontWeight={"bold"}>
            Contact Us
          </Typography>
          <Typography sx={{ py: 4 }} variant="h6">
            Whether you are looking to buy, sell, rent, or invest in Dubai’s real estate market, AX Property is here to support you every step of the way. Connect with us today to learn more about how we can help you achieve your property goals.
          </Typography>
        </Box>
      </Box>
    </div>
  );
};

export default About;
