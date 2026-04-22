import Box from "@material-ui/core/Box";
import {
  createMuiTheme,
  makeStyles,
  ThemeProvider as MuiThemeProvider,
} from "@material-ui/core/styles";
import Tab from "@material-ui/core/Tab";
import Tabs from "@material-ui/core/Tabs";
import PropTypes from "prop-types";
import React, { useEffect } from "react";
import { useDispatch, connect } from "react-redux";
import { getAllGoal, selectedGoal } from "../../actions/goal";
import { getAllPlan, selectedPlan } from "../../actions/plan";
import { getAllAction } from "../../actions/goalAction";
import { viewLov } from "../../actions/util";
import PattonCard from "./../PattonCard";

import ViewGoal from "../goal/ViewGoal";
import ViewPlan from "../plan/ViewPlan";
import ViewGoalAction from "../goalAction/ViewGoalAction";
import ViewQuestion from "../questions/ViewQuestion";
import { getAllQuestion } from "../../actions/question";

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
        <Box p={4}>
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

const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
    fontFamily: `"SF Pro Text", "Myriad Set Pro", "SF Pro Icons", "Helvetica Neue",
      "Helvetica", "Arial", sans-serif`,
    width: "100%",
    height: "1%",
    backgroundColor: theme.palette.background.paper,
  },
}));

const AdminGapPage = ({
  sendMsg,
  goalIdFromStore,
  planIdFromStore,
  goals,
  plans,
}) => {
  const classes = useStyles();
  const [value, setValue] = React.useState(0);
  const [goalId, setGoalId] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  useEffect(() => {
    sendMsg();
  }, []);

  useEffect(() => {
    if (goalIdFromStore !== -1) {
      setGoalId(goalIdFromStore);
    }
  }, [goalIdFromStore]);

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
            label="Goal"
            textColor="secondary"
            style={{
              fontSize: "12px",
              fontFamily: `"SF Pro Text", "Myriad Set Pro", "SF Pro Icons", "Helvetica Neue",
            "Helvetica", "Arial", sans-serif`,
            }}
            {...a11yProps(0)}
          />
          <Tab
            label="Plan"
            textColor="secondary"
            style={{
              fontSize: "12px",
              fontFamily: `"SF Pro Text", "Myriad Set Pro", "SF Pro Icons", "Helvetica Neue",
            "Helvetica", "Arial", sans-serif`,
            }}
            {...a11yProps(1)}
          />
          <Tab
            label="Action"
            textColor="secondary"
            style={{
              fontSize: "12px",
              fontFamily: `"SF Pro Text", "Myriad Set Pro", "SF Pro Icons", "Helvetica Neue",
            "Helvetica", "Arial", sans-serif`,
            }}
            {...a11yProps(2)}
          />
          <Tab
            label="QBank"
            textColor="secondary"
            style={{
              fontSize: "12px",
              fontFamily: `"SF Pro Text", "Myriad Set Pro", "SF Pro Icons", "Helvetica Neue",
            "Helvetica", "Arial", sans-serif`,
            }}
            {...a11yProps(3)}
          />
        </Tabs>
      </MuiThemeProvider>
      <TabPanel value={value} index={0}>
        <PattonCard
          goalId={goalIdFromStore}
          planId={planIdFromStore}
          plans={plans}
          goals={goals}
        />
        <ViewGoal />
      </TabPanel>
      <TabPanel value={value} index={1}>
        <PattonCard
          goalId={goalIdFromStore}
          planId={planIdFromStore}
          plans={plans}
          goals={goals}
        />
        <ViewPlan goalId={goalId} />
      </TabPanel>
      <TabPanel value={value} index={2}>
        <PattonCard
          goalId={goalIdFromStore}
          planId={planIdFromStore}
          plans={plans}
          goals={goals}
        />
        <ViewGoalAction />
      </TabPanel>
      <TabPanel value={value} index={3}>
        <ViewQuestion />
      </TabPanel>
    </div>
  );
};

const mapDispatchToProps = (dispatch) => {
  return {
    sendMsg: (x) => {
      dispatch(getAllGoal());
      dispatch(getAllPlan());
      dispatch(getAllAction());
      dispatch(getAllQuestion());
      dispatch(selectedGoal(-1));
      dispatch(selectedPlan(-1));
    },
  };
};

const mapStateToProps = (state) => {
  return {
    role: state.login.role,
    userId: state.login.dbId,
    goals: state.goal.goals,
    plans: state.plan.plans,
    goalIdFromStore: state.goal.selectedGoal,
    planIdFromStore: state.plan.selectedPlan,
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AdminGapPage);
