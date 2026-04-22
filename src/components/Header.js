import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import AppBar from "@material-ui/core/AppBar";
import Box from "@material-ui/core/Box";
import { makeStyles } from "@material-ui/core/styles";
import Tab from "@material-ui/core/Tab";
import Tabs from "@material-ui/core/Tabs";
import Typography from "@material-ui/core/Typography";
import FavoriteIcon from "@material-ui/icons/Favorite";
import HelpIcon from "@material-ui/icons/Help";
import PersonPinIcon from "@material-ui/icons/PersonPin";
import HomeRounded from "@material-ui/icons/HomeRounded";
import ShoppingBasket from "@material-ui/icons/ShoppingBasket";
import ThumbDown from "@material-ui/icons/ThumbDown";
import ThumbUp from "@material-ui/icons/ThumbUp";
import PropTypes from "prop-types";
import { default as React } from "react";
import { connect } from "react-redux";
import { NavLink, Link } from "react-router-dom";
import { history } from "./../routers/AppRouters";
import "./../styles/NavBar.css";
import AccountCircleIcon from "@material-ui/icons/AccountCircle";
import { triggerRemainder } from "../actions/remainder";
import { Tooltip } from "@material-ui/core";

const Header = (props) => (
  <div
    className="navbar"
    style={{
      position: "-webkit-sticky",
      position: "sticky",
      top: 0,
      zIndex: 99999,
    }}
  >
    <NavLink
      to="/home"
      exact={true}
      onClick={(e) => e.preventDefault()}
      style={{ pointerEvents: "none" }}
    >
      {" "}
      <FontAwesomeIcon size="1x" icon="lightbulb" color="yellow" /> Patton
      Management System{" "}
      <FontAwesomeIcon size="1x" icon="lightbulb" color="yellow" />
    </NavLink>

    <Tooltip title="Landing Page" placement="bottom-start">
      <NavLink
        to="/home"
        activeStyle={{
          color: "#15b5ea",
        }}
      >
        <FontAwesomeIcon size="1x" icon="home" /> Home
      </NavLink>
    </Tooltip>

    {/* <NavLink
      to="/user"
      activeStyle={{
        color: "#15b5ea",
      }}
    >
      User
    </NavLink> */}

    {props.role !== "Tech-Supervisor" && (
      <Tooltip title="Intern Onboarding" placement="bottom-start">
        <NavLink
          to="/onboarding"
          activeStyle={{
            color: "#15b5ea",
          }}
        >
          <FontAwesomeIcon size="1x" icon="space-shuttle" /> On-Boarding
        </NavLink>
      </Tooltip>
    )}

    {props.role === "Sadmin" && (
      <Tooltip title="Master Goal-Plan-Action" placement="bottom-start">
        <NavLink
          to="/gap"
          activeStyle={{
            color: "#15b5ea",
          }}
        >
          <FontAwesomeIcon size="1x" icon="bullseye" /> Goal-Action-Plan
        </NavLink>
      </Tooltip>
    )}

    {/* <Tooltip title="Intern Plan" placement="bottom-start">
      <NavLink
        to="/internPlans"
        activeStyle={{
          color: "#15b5ea",
        }}
      >
        <FontAwesomeIcon size="1x" icon="road" /> Plan
      </NavLink>
    </Tooltip> */}

    {/* <Tooltip title="Intern Action" placement="bottom-start">
      <NavLink
        to="/internActions"
        activeStyle={{
          color: "#15b5ea",
        }}
      >
        <FontAwesomeIcon size="1x" icon="paper-plane" /> Action
      </NavLink>
    </Tooltip> */}
    <Tooltip title="Intern Mentoring" placement="bottom-start">
      <NavLink
        to="/mmins"
        activeStyle={{
          color: "#15b5ea",
        }}
      >
        <FontAwesomeIcon size="1x" icon="user-clock" /> Mentor Minutes
      </NavLink>
    </Tooltip>

    <Tooltip title="Manage Intern" placement="bottom-start">
      <NavLink
        to="/mngIntern"
        activeStyle={{
          color: "#15b5ea",
        }}
      >
        <FontAwesomeIcon size="1x" icon="graduation-cap" /> Manage Intern
      </NavLink>
    </Tooltip>

    {/* <Tooltip title="Remainder" placement="bottom-start">
      <NavLink
        to="/rmdr"
        activeStyle={{
          color: "#15b5ea",
        }}
      >
        <FontAwesomeIcon size="1x" icon="bell" /> Remainder
      </NavLink>
    </Tooltip> */}

    {props.role === "Sadmin" && (
      <Tooltip title="Trigger Remainder" placement="bottom-start">
        <NavLink
          to="/exp"
          activeStyle={{
            color: "#15b5ea",
          }}
          isActive={() => {
            // if () {
            return false;
            // }
          }}
        >
          <FontAwesomeIcon
            size="1x"
            icon="bomb"
            onClick={() => {
              console.log("I am gonig here in Trigger...!!!");
              props.dispatch(triggerRemainder());
            }}
          />{" "}
          Remainder
        </NavLink>
      </Tooltip>
    )}

    {/* <NavLink
      to="/dashboard"
      activeStyle={{
        color: "#15b5ea",
      }}
    >
      <FontAwesomeIcon icon="tachometer-alt" size="1x" /> Dashboard
    </NavLink> */}

    {/* <NavLink
      to="/punchbag"
      activeStyle={{
        color: "#15b5ea",
      }}
    >
      Punch Bag
    </NavLink>  */}

    {/* <NavLink to="/tracking">Tracking</NavLink>
        <NavLink to="/statusreport">Status Report</NavLink> */}
    {/* <NavLink
      to="/certify"
      activeStyle={{
        color: "#15b5ea",
      }}
    >
      CERTIFY
    </NavLink> */}

    {/* <NavLink
      to="/standards"
      activeStyle={{
        fontWeight: "bold",
        color: "white",
      }}
    >
      STANDARDS
    </NavLink> */}

    {/* <NavLink
      to="/help"
      activeStyle={{
        color: "#b89321",
      }}
    >
      HELP
    </NavLink> */}

    <Tooltip title="Sign-Out" placement="bottom-start">
      <NavLink
        to="/logout"
        style={{ float: "right" }}
        onClick={props.handleLogout}
      >
        <FontAwesomeIcon icon="sign-out-alt" />
      </NavLink>
    </Tooltip>

    <NavLink to="/user" style={{ float: "right" }}>
      {"  "} Hi {props.user.split("")[0].toUpperCase()}
      {""}
      {props.user.split("").slice(1).join("")}
    </NavLink>

    {/* <NavLink to="" className="navbarAbsolute" ><FontAwesomeIcon icon="user" /> User</NavLink> */}
  </div>
);

// function TabPanel(props) {
//     const { children, value, index, ...other } = props;

//     return (
//         <div
//             role="tabpanel"
//             hidden={value !== index}
//             id={`scrollable-force-tabpanel-${index}`}
//             aria-labelledby={`scrollable-force-tab-${index}`}
//             {...other}
//         >
//             {value === index && (
//                 <Box p={3}>
//                     <Typography>{children}</Typography>
//                 </Box>
//             )}
//         </div>
//     );
// }

// TabPanel.propTypes = {
//     children: PropTypes.node,
//     index: PropTypes.any.isRequired,
//     value: PropTypes.any.isRequired,
// };

// function a11yProps(index) {
//     return {
//         id: `scrollable-force-tab-${index}`,
//         'aria-controls': `scrollable-force-tabpanel-${index}`,
//     };
// }

// const useStyles = makeStyles((theme) => ({
//     root: {
//         flexGrow: 1,
//         width: '100%',
//         backgroundColor: theme.palette.background.paper,
//     },
// }));

// function Header() {
//     const classes = useStyles();
//     const [value, setValue] = React.useState(0);

//     const handleChange = (event, newValue) => {
//         console.log("newValue", newValue);
//         switch (newValue) {
//             case 0:
//                 history.push('/home');
//                 break;
//             case 1:
//                 history.push('/bench');
//                 break;
//             case 2:
//                 history.push('/support');
//                 break;
//             case 3:
//                 history.push('/help');
//                 break;
//         }
//         setValue(newValue);
//     };

//     return (
//         <div className={classes.root}>
//             <AppBar position="static" color="default">
//                 <Typography  variant="primary" className={classes.title} style={{"float":"right"}}>
//                     Central Hiring System
//                 </Typography>
//                 <Tabs
//                     value={value}
//                     onChange={handleChange}
//                     variant="scrollable"
//                     scrollButtons="on"
//                     indicatorColor="secondary"
//                     textColor="secondary"
//                     aria-label="scrollable force tabs example"
//                 >
//                     {/* <Tab label="Central Hiring System" /> */}
//                     <Tab label="Home" icon={<HomeRounded />} {...a11yProps(0)} />
//                     <Tab label="Bench" icon={<FavoriteIcon />}   {...a11yProps(1)} />
//                     <Tab label="Support" icon={<PersonPinIcon />} {...a11yProps(2)} />
//                     <Tab label="Help" icon={<HelpIcon />}  {...a11yProps(3)} />
//                 </Tabs>

//             </AppBar>
//             {/* <TabPanel value={value} index={0}>
//             Item One
//               </TabPanel>
//         <TabPanel value={value} index={1}>
//             Item Two
//             </TabPanel>
//         <TabPanel value={value} index={2}>
//             Item Three
//             </TabPanel>
//         <TabPanel value={value} index={3}>
//             Item Four
//             </TabPanel> */}
//         </div>
//     );
// }

export default connect()(Header);
