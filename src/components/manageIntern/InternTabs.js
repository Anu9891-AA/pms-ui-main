import React, { useEffect } from "react";
import { connect } from "react-redux";
import { makeStyles } from "@material-ui/core/styles";
import { createMuiTheme } from "@material-ui/core/styles";
import { ThemeProvider as MuiThemeProvider } from "@material-ui/core/styles";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import {
  availableInterns,
  availableInternAction,
} from "./../../selectors/selectIntern";
import PropTypes from "prop-types";
import Box from "@material-ui/core/Box";
import PattonCardIntern from "./../PattonCardIntern";
import Table from "../Table/index";

const THEME = createMuiTheme({
  typography: {
    fontFamily: `"SF Pro Text", "Myriad Set Pro", "SF Pro Icons", "Helvetica Neue",
        "Helvetica", "Arial", sans-serif`,
    fontSize: `10px`,
  },
  palette: {
    primary: {
      light: "#757ce8",
      main: "#3f50b5",
      dark: "#002884",
      contrastText: "#fff",
    },
    secondary: {
      light: "rgba(0, 38, 88, 0.91)",
      main: "rgba(0, 38, 88, 0.91)",
      // dark: "rgba(225, 110, 28, 0.91)",
      contrastText: "#fff",
    },
  },
});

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
          <div>{children}</div>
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
    "aria-controls": `scrollable-force-tabpanel-${index}`,
  };
}
const useStyles1 = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
    fontFamily: "Montserrat",
    width: "100%",
    height: "1%",
    backgroundColor: theme.palette.background.paper,
  },
}));

const InternTabs = ({
  goalData,
  planData,
  actionData,
  mentorData,
  goalColumnFeed,
  setPlanData,
  planColumnFeed,
  actionColumnFeed,
  dataFeedAction,
  selectedInternPlan,
  mentorColumnFeed,
  planIdFromStore,
  goals,
  plans,
}) => {
  const classes = useStyles1();
  const [value, setValue] = React.useState(0);
  const [action, setActionData] = React.useState(dataFeedAction);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <div>
      <MuiThemeProvider theme={THEME}>
        <Tabs
          value={value}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons="on"
          indicatorColor="secondary"
          textColor="secondary"
          size="small"
          aria-label="scrollable force tabs example"
        >
          <Tab
            label="Goal Info"
            textColor="secondary"
            style={{ fontSize: "12px" }}
            {...a11yProps(0)}
          />
          <Tab
            label="Plan Info"
            textColor="secondary"
            style={{ fontSize: "12px" }}
            {...a11yProps(1)}
          />
          <Tab
            label="Activity Info"
            textColor="secondary"
            style={{ fontSize: "12px" }}
            {...a11yProps(2)}
          />
          <Tab
            label="Mentor Info"
            textColor="secondary"
            style={{ fontSize: "12px" }}
            {...a11yProps(3)}
          />
        </Tabs>
      </MuiThemeProvider>
      <TabPanel value={value} index={0}>
        <div>
          <>
            <PattonCardIntern
              planId={planIdFromStore}
              plans={plans}
              goals={goals}
              dataLength={goalData.length}
            />
            {goalData.length > 0 ? (
              <>
                <Table
                  title={"Intern-Goal"}
                  toolbarEnable={"Intern-Goal"}
                  columnFeed={goalColumnFeed}
                  dataFeed={goalData || []}
                  hiddenColumns={["goalId", "internId", "internName"]}
                />
                <p>...</p>
              </>
            ) : (
              ""
            )}
          </>
        </div>
      </TabPanel>
      <TabPanel value={value} index={1}>
        <>
          <PattonCardIntern
            planId={planIdFromStore}
            plans={plans}
            goals={goals}
            dataLength={planData.length}
          />
          {planData.length > 0 ? (
            <>
              <Table
                title={"Intern-Plan"}
                columnFeed={planColumnFeed}
                dataFeed={planData || []}
                hiddenColumns={["goalId", "internName", "goalName"]}
              />
              <p>...</p>
            </>
          ) : (
            ""
          )}
        </>
      </TabPanel>

      <TabPanel value={value} index={2}>
        <>
          <PattonCardIntern
            planId={planIdFromStore}
            plans={plans}
            goals={goals}
            dataLength={actionData.length}
          />
          {actionData.length > 0 ? (
            <>
              <Table
                title={"Intern-Action"}
                columnFeed={actionColumnFeed}
                dataFeed={actionData || []}
                hiddenColumns={[
                  "createdDate",
                  "updatedDate",
                  "longDescription",
                  "shortDescription",
                  // "submittedDate",
                  // "type",
                  "status",
                  "planId",
                  "planName",
                ]}
              />
              <p>...</p>
            </>
          ) : (
            ""
          )}
        </>
      </TabPanel>
      <TabPanel value={value} index={3}>
        <>
          <PattonCardIntern
            planId={planIdFromStore}
            plans={plans}
            goals={goals}
            dataLength={mentorData.length}
          />
          {mentorData.length > 0 ? (
            <>
              <Table
                title={"Intern-Mentor"}
                columnFeed={mentorColumnFeed}
                dataFeed={mentorData || []}
                hiddenColumns={[
                  // "description",
                  "updatedby",
                  "createdby",
                  "internId",
                  "internEmail",
                  "internName",
                ]}
              />
              <p>...</p>
            </>
          ) : (
            ""
          )}
        </>
      </TabPanel>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    dataFeedAction: availableInternAction(state),
    planIdFromStore: state.manageIntern.selectedInternPlan,
    plans: state.manageIntern.manageInternPlans,
    goals: state.manageIntern.manageInternGoals,
  };
};

export default connect(mapStateToProps, null)(InternTabs);
