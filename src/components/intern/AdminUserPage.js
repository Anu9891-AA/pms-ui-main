import Box from '@material-ui/core/Box';
import { makeStyles } from '@material-ui/core/styles';
import Tab from '@material-ui/core/Tab';
import Tabs from '@material-ui/core/Tabs';
import Typography from '@material-ui/core/Typography';
import PropTypes from 'prop-types';
import React from 'react';


function TabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`scrollable-force-tabpanel-${index}`}
            aria-labelledby={`scrollable-force-tab-${index}`}
            {...other}
        >
            {value === index && (
                <Box p={3}>
                    <Typography>{children}</Typography>
                </Box>
            )}
        </div>
    );
}

TabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.any.isRequired,
    value: PropTypes.any.isRequired,
};

function a11yProps(index) {
    return {
        id: `scrollable-force-tab-${index}`,
        'aria-controls': `scrollable-force-tabpanel-${index}`,
    };
}

const useStyles = makeStyles((theme) => ({
    root: {
        flexGrow: 1,
        fontFamily: 'Montserrat',
        width: '100%',
        height: '1%',
        backgroundColor: theme.palette.background.paper,
    },
}));

const AdminUserPage = () => {
    const classes = useStyles();
    const [value, setValue] = React.useState(0);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    return (
        <div style={{"paddingLeft":"10px"}}>
            {/* <Tabs
                value={value}
                onChange={handleChange}
                variant="scrollable"
                scrollButtons="on"
                indicatorColor="primary"
                textColor="primary"
                size="small"
                aria-label="scrollable force tabs example"
            >
                <Tab label="Users" textColor="primary" style={{ "fontFamily": "Montserrat", }} {...a11yProps(0)} />
                <Tab label="Buckets" textColor="primary" style={{ "fontFamily": "Montserrat" }} {...a11yProps(1)} />
            </Tabs> */}

            {/* <TabPanel value={value} index={0}> */}
            
            {/* </TabPanel> */}
            {/* <TabPanel value={value} index={1}>
            </TabPanel> */}
        </div>
    );
}

export default AdminUserPage;
