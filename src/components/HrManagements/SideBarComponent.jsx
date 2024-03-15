import React from 'react';
import { Link } from 'react-router-dom';
import { ListItem, ListItemButton, ListItemIcon, ListItemText} from '@mui/material';
import { Colors } from '../../utils/Colors';
import PersonIcon from '@mui/icons-material/Person';

const SideBarComponent = ({ to, text, location, pathMatch, open, sx, dashboard }) => {
  return (
    <Link to={to} style={{ textDecoration: "none", color: "inherit", padding: "0px 6px 0px 6px", ...sx }}>
      <ListItem
        disablePadding
        sx={{
          paddingTop: "0px",
          paddingBottom: "0px",
          display: "block",
          borderRadius: "10px",
          backgroundColor: location.pathname === pathMatch ? Colors.SideBarItembgcolor : "#fff",
          color: location.pathname === pathMatch ? Colors.SibarItemcolor : "",
        }}
      >
        <ListItemButton
          sx={{
            minHeight: 48,
            justifyContent: "center",
            px: 2,
          }}
        >
          <ListItemIcon
            sx={{
              minWidth: 0,
              mr: open ? 2 : "auto",
            }}
          >
            <PersonIcon sx={{ color: location.pathname === pathMatch ? Colors.SibarItemcolor : "" }} />
          </ListItemIcon>
          <ListItemText
            primary={dashboard ? dashboard : text}
            sx={{
              opacity: open ? 1 : 0,
              "& .MuiTypography-root": {
                fontWeight: 600,
                fontSize: "15px",
              },
            }}
          />
          
        </ListItemButton>
      </ListItem>
    </Link>
  );
};

export default SideBarComponent;
