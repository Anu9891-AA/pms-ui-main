import { Button, FormControl } from "@material-ui/core";
import MenuItem from "@material-ui/core/MenuItem";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import {
  KeyboardDatePicker,
  MuiPickersUtilsProvider,
} from "@material-ui/pickers";
import moment from "moment";
import MomentUtils from "@date-io/moment";
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import "../../styles/dashboard.css";
import {
  manageInternAction,
  manageInternGoal,
  manageInternMentor,
  manageInternPlan,
  selectedManageInternPlan,
} from "./../../actions/manageIntern";
import { availableGoal } from "./../../selectors/selectGLP";
import { availableInterns } from "./../../selectors/selectIntern";
import {
  getAction,
  getGoal,
  getMentor,
  getPlan,
} from "./../../selectors/selectMngIntern";
import InternTabs from "./InternTabs";

const useStyles = makeStyles((theme) => ({
  input: {
    backgroundColor: "#dcebec",
    marginTop: "8px",
  },
  root: {
    marginTop: "23px",
  },
}));

const initialFilterValue = {
  startDate: moment().add(-30, "days").format("YYYY/MM/DD"),
  endDate: moment().format("YYYY/MM/DD"),
  internId: "SELECT",
};

const ManageIntern = ({
  sendMsg,
  dataFeedGoal,
  dataFeedPlan,
  dataFeedAction,
  dataFeedMentor,
  availableInterns,
  planId,
}) => {
  const classes = useStyles();

  const goalColumnFeed = [
    {
      Header: "Intern Id",
      accessor: "internId",
    },
    {
      Header: "Intern Name",
      accessor: "internName",
    },
    {
      Header: "Goal Name",
      accessor: "goalName",
    },
    {
      Header: "Start Date",
      accessor: "startDate",
    },
    {
      Header: "End Date",
      accessor: "endDate",
    },
    {
      Header: "Goal-Supervisor",
      accessor: "supervisor",
    },
    {
      Header: "Goal-Mentor",
      accessor: "mentor",
    },
    {
      Header: "Goal-Councillor",
      accessor: "councillor",
    },
  ];

  const planColumnFeed = [
    {
      Header: "Plan Name",
      accessor: "name",
    },
    {
      Header: "Plan Level",
      accessor: "level",
    },
    {
      Header: "Short Description",
      accessor: "description",
    },
    {
      Header: "Scope",
      accessor: "scope",
    },
    {
      Header: "Goal",
      accessor: "goalId",
    },
    {
      Header: "Goal Name",
      accessor: "goalName",
    },
    {
      Header: "Intern Name",
      accessor: "internName",
    },
  ];

  const actionColumnFeed = [
    {
      Header: "Action Name",
      accessor: "name",
    },
    {
      Header: "Sequence No",
      accessor: "seqNo",
    },
    {
      Header: "Plan No",
      accessor: "planId",
    },
    {
      Header: "Plan Name",
      accessor: "planName",
    },
    {
      Header: "Activity Type",
      accessor: "type",
    },
    {
      Header: "Deadline",
      accessor: "deadline",
    },
    {
      Header: "Short Description",
      accessor: "shortDescription",
    },
    {
      Header: "Long Description",
      accessor: "longDescription",
    },
    {
      Header: "Submitted Date",
      accessor: "submittedDate",
    },
    {
      Header: "Status",
      accessor: "status",
    },
    {
      Header: "Creation Date",
      accessor: "createdDate",
    },
    {
      Header: "Updated Date",
      accessor: "updatedDate",
    },
  ];

  const mentorColumnFeed = [
    {
      Header: "Intern Id",
      accessor: "internId",
    },
    {
      Header: "Intern Name",
      accessor: "internName",
    },
    {
      Header: "Mentor Name",
      accessor: "mentor",
    },

    {
      Header: "Description",
      accessor: "description",
    },
    {
      Header: "Total Hours",
      accessor: "totalHours",
    },
    {
      Header: "Total Duration",
      accessor: "totalDuration",
    },
    {
      Header: "Meeting Date",
      accessor: "date",
    },

    {
      Header: "Intern Email",
      accessor: "internEmail",
    },
  ];

  const [internId, setinternId] = useState(initialFilterValue.internId);
  const [filterData, setFilterData] = useState("");

  const [startDate, setStartDate] = useState(initialFilterValue.startDate);
  const [endDate, setEndDate] = useState(initialFilterValue.endDate);

  const [plan, setPlan] = useState(planId);

  const [goalData, setGoalData] = useState(dataFeedGoal);
  const [planData, setPlanData] = useState(dataFeedPlan);
  const [actionData, setActionData] = useState(dataFeedAction);
  const [mentorData, setMentorData] = useState(dataFeedMentor);

  useEffect(() => {
    let goal = dataFeedGoal.map((e) => {
      e.internId = e.internGoal !== undefined ? e.internGoal.internId : 0;
      e.goalId = e.internGoal !== undefined ? e.internGoal.goalId : 0;
      return e;
    });
    goal = goal.sort((a, b) => (a.internId < b.internId ? -1 : 0));
    setGoalData(goal);
  }, [dataFeedGoal]);

  /***
   * For Plan...
   */
  useEffect(() => {
    setPlanData(dataFeedPlan);
  }, [dataFeedPlan]);

  /*****
   * For Actions
   */
  useEffect(() => {
    if (planId !== -99) {
      console.log("planId from manageIntern", planId);
      let filteredData = dataFeedAction.filter(
        (e) => e.internAction["planId"] === planId
      );
      setActionData(filteredData);
    } else {
      setActionData(dataFeedAction);
    }
  }, [dataFeedAction, planId]);

  /*****
   * For Mentor
   */
  useEffect(() => {
    setMentorData(dataFeedMentor);
  }, [dataFeedMentor]);

  const handleChange = (internId) => {
    try {
      console.log("internId from intern...", internId.target.value);
      setinternId(internId.target.value);
    } catch (e) {
      console.log("value of e...", e);
    }
  };

  const submit = (event) => {
    let values = {};
    try {
      if (startDate) {
        values.startDate =
          typeof startDate === "object"
            ? moment(startDate).format("YYYY/MM/DD")
            : startDate;
      } else {
        values.startDate = initialFilterValue.startDate;
      }
      if (endDate) {
        values.endDate =
          typeof endDate === "object"
            ? moment(endDate).format("YYYY/MM/DD")
            : endDate;
      } else {
        values.endDate = initialFilterValue.endDate;
      }

      if (internId !== "SELECT") {
        values.internId = internId !== undefined ? internId : 0;
      } else {
        values.internId = -1;
      }

      let x = availableGoal(dataFeedGoal, values.internId);

      if (values.internId !== undefined && values.internId !== -1) {
        sendMsg(values);
        setGoalData([]);
        setPlanData([]);
        setActionData([]);
        setMentorData([]);
      }
      setFilterData("PingPong");
      event.preventDefault();
    } catch (e) {
      console.log("value of e...", e);
    }
  };

  return (
    <div>
      <form
        onSubmit={(startDate, endDate, bktId) =>
          submit(startDate, endDate, bktId)
        }
        style={{ paddingLeft: "3%" }}
      >
        <MuiPickersUtilsProvider utils={MomentUtils}>
          <KeyboardDatePicker
            // disableToolbar
            variant="inline"
            // autoOk={true}
            format="YYYY/MM/DD"
            margin="normal"
            // id="date-picker-inline"
            name="startDate"
            label="Start Date"
            value={startDate}
            onChange={setStartDate}
            KeyboardButtonProps={{
              "aria-label": "change date",
            }}
          />
          {"   "}
          <KeyboardDatePicker
            // disableToolbar
            variant="inline"
            autoOk={true}
            format="YYYY/MM/DD"
            margin="normal"
            // id="date-picker-inline"
            name="endDate"
            label="End Date"
            value={endDate}
            onChange={setEndDate}
            KeyboardButtonProps={{
              "aria-label": "change date",
            }}
          />
        </MuiPickersUtilsProvider>
        <span>{""}</span>
        <span style={{ paddingLeft: "5px" }}>
          <FormControl style={{ minWidth: "13%" }}>
            <TextField
              select
              name="internId"
              autoFocus
              variant="filled"
              size="medium"
              margin="dense"
              label="Intern"
              value={internId || "SELECT"}
              InputProps={{
                className: classes.input,
              }}
              onChange={(internId) => handleChange(internId)}
            >
              <MenuItem value={"SELECT"}>Select Intern</MenuItem>
              {availableInterns.map((e, i) => (
                <MenuItem value={e.id} key={i}>
                  {e.name}
                </MenuItem>
              ))}
            </TextField>
          </FormControl>
        </span>

        <span style={{ paddingLeft: "20px" }}>
          <Button
            type="submit"
            value="Submit"
            variant="outlined"
            color="primary"
            style={{
              // float: "right",
              marginTop: "26px",
              paddingRight: "40px",
            }}
          >
            Filter Data
          </Button>
        </span>
      </form>

      <div className="clearfix"></div>

      <div className="row">
        <div className="row">
          {internId !== "SELECT" && filterData !== "" && (
            <InternTabs
              goalData={goalData || []}
              planData={planData || []}
              actionData={actionData || []}
              mentorData={mentorData || []}
              goalColumnFeed={goalColumnFeed}
              planColumnFeed={planColumnFeed}
              actionColumnFeed={actionColumnFeed}
              mentorColumnFeed={mentorColumnFeed}
            />
          )}
          <br></br>
        </div>
      </div>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    availableInterns: availableInterns(state),
    dataFeedGoal: state.manageIntern.manageInternGoals,
    dataFeedPlan: state.manageIntern.manageInternPlans,
    dataFeedAction: state.manageIntern.manageInternActions,
    dataFeedMentor: state.manageIntern.manageInternMentors,
    planId: state.manageIntern.selectedInternPlan,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    sendMsg: (x) => {
      if (x) {
        dispatch(manageInternPlan(x));
        dispatch(manageInternAction(x));
        dispatch(manageInternGoal(x));
        dispatch(manageInternMentor(x));
        dispatch(selectedManageInternPlan(-99));
      }
    },
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(ManageIntern);
