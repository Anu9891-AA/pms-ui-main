import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import AddUserDialog from "../user/AddUserDialog";
import AddLovDialog from "../user/AddLovDialog";
import AddInternDialog from "../intern/AddInternDialog";
import AddGoalDialog from "../goal/AddGoalDialog";
import AddInternGoalDialog from "../goalIntern/AddInternGoalDialog";
import AddInternPlanDialog from "../planIntern/AddInternPlanDialog";
import AddGoalActionDialog from "../goalAction/AddGoalActionDialog";
import AddInternGoalActionDialog from "../goalActionIntern/AddInternGoalActionDialog";
import AddPlanDialog from "../plan/AddPlanDialog";
import AddQuestionDialog from "../questions/AddQuestionDialog";
import AddMentorDialog from "../mentor-minutes/AddMentorDialog";
import AddTrackingDialog from "../tracking/AddTrackingDialog";
import AddRemainderDialog from "../remainder/AddRemainderDialog";
import CachedIcon from "@material-ui/icons/Cached";
import ToggleOffIcon from "@material-ui/icons/ToggleOff";
import ToggleOnIcon from "@material-ui/icons/ToggleOn";

import clsx from "clsx";
import { FormControl, TextField, MenuItem } from "@material-ui/core";
import DeleteIcon from "@material-ui/icons/Delete";
import EditIcon from "@material-ui/icons/Edit";
import GlobalFilter from "./Filter";
import IconButton from "@material-ui/core/IconButton";
import CheckCircle from "@material-ui/icons/CheckCircle";
import CancelIcon from "@material-ui/icons/Cancel";
import { lighten, makeStyles } from "@material-ui/core/styles";
import PropTypes from "prop-types";
import Toolbar from "@material-ui/core/Toolbar";
import Typography from "@material-ui/core/Typography";
import Tooltip from "@material-ui/core/Tooltip";
import { availableGoals } from "../../selectors/dropdown";
import { availableInterns } from "../../selectors/selectIntern";
import { selectedGoal } from "./../../actions/goal";
import { selectedPlan } from "../../actions/plan";
import { selectedManageInternPlan } from "../../actions/manageIntern";

const useToolbarStyles = makeStyles((theme) => ({
  root: {
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(1),
  },
  highlight:
    theme.palette.type === "light"
      ? {
          color: theme.palette.secondary.main,
          backgroundColor: lighten(theme.palette.secondary.light, 0.85),
        }
      : {
          color: theme.palette.text.primary,
          backgroundColor: theme.palette.secondary.dark,
        },
  title: {
    flex: "1 1 100%",
  },
}));

const TableToolbar = (props) => {
  const classes = useToolbarStyles();
  const {
    state,
    numSelected,
    selectedRowIds,
    selectedRecord,
    addHandler,
    deleteHandler,
    editHandler,
    availableInterns,
    // filterBasedOnGoal,
    availableMentors,
    preGlobalFilteredRows,
    setGlobalFilter,
    globalFilter,
    getActiveRecords,
    getInActiveRecords,
    resetRecords,
    title,
    sendMsg,
    setFilter,
    internDrpFilter,
    // internFilter,
  } = props;

  useEffect(() => {
    if (
      (title === "Goal" || title === "Plan" || title === "Intern-Plan") &&
      numSelected === 1
    ) {
      let x = selectedRecord();
      sendMsg(title, x);
    }
  }, [selectedRowIds]);

  let deleteInfo = {};
  deleteInfo.title = title;
  let detailInfo = {};
  detailInfo.isView = true;

  let [internFilter, setInternFilter] = useState(internDrpFilter);
  const [active, setActive] = React.useState(true);

  return (
    <Toolbar
      className={clsx(classes.root, {
        [classes.highlight]: numSelected > 0,
      })}
    >
      {title !== "" &&
        title !== "Mentor" &&
        title !== "User" &&
        title !== "List Of Values" &&
        title !== "QBank" && (
          <Tooltip title="Active">
            <IconButton
              onClick={() => getActiveRecords(state, title)}
              style={{ float: "left", color: "green" }}
            >
              <CheckCircle fontSize="small" />
            </IconButton>
          </Tooltip>
        )}

      {title !== "" &&
        title !== "Mentor" &&
        title !== "User" &&
        title !== "List Of Values" &&
        title !== "QBank" && (
          <Tooltip title="InActive">
            <IconButton
              onClick={() => getInActiveRecords(state, title)}
              style={{ float: "left", color: "red" }}
            >
              <CancelIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        )}

      {title !== "" &&
        title !== "Mentor" &&
        title !== "User" &&
        title !== "List Of Values" &&
        title !== "QBank" && (
          <Tooltip title="Clear">
            <IconButton
              onClick={() => resetRecords()}
              style={{ float: "left", color: "#15b5ea" }}
            >
              <CachedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        )}
      {/* {title === "Mentor" && (
        <IconButton
          onClick={(toggle) => {
            setActive(!active);
            // return getActiveRecords(active, goalFilter);
          }}
          style={{ float: "left" }}
        >
          {active === true && (
      console.log("🚀 ~ file: Toolbar.js ~ line 168 ~ useEffect ~ availableMentors", availableMentors)
      console.log("🚀 ~ file: Toolbar.js ~ line 168 ~ useEffect ~ availableMentors", availableMentors)
            <Tooltip title="InActive">
              <ToggleOffIcon fontSize="large" />
            </Tooltip>
          )}
          {active === false && (
            <Tooltip title="Active">
              <ToggleOnIcon fontSize="large" />
            </Tooltip>
          )}
        </IconButton>
      )} */}

      {title === "User" && (
        <AddUserDialog addHandler={addHandler} isEdit={false} title={"User"} />
      )}
      {title === "List Of Values" && (
        <AddLovDialog
          addHandler={addHandler}
          isEdit={false}
          title={"List Of Values"}
        />
      )}
      {title === "Intern" && (
        <AddInternDialog
          addHandler={addHandler}
          isEdit={false}
          title={"Intern"}
        />
      )}
      {title === "Goal" && (
        <AddGoalDialog addHandler={addHandler} isEdit={false} title={"Goal"} />
      )}

      {title === "Intern-Goal" && (
        <AddInternGoalDialog
          addHandler={addHandler}
          isEdit={false}
          title={title}
        />
      )}

      {title === "Intern-Plan" && (
        <AddInternPlanDialog
          addHandler={addHandler}
          isEdit={false}
          title={title}
        />
      )}

      {title === "Intern-Action" && (
        <AddInternGoalActionDialog
          addHandler={addHandler}
          isEdit={false}
          title={title}
        />
      )}

      {title === "Action" && (
        <AddGoalActionDialog
          addHandler={addHandler}
          isEdit={false}
          title={"Action"}
        />
      )}
      {title === "Plan" && (
        <AddPlanDialog addHandler={addHandler} isEdit={false} title={"Plan"} />
      )}

      {title === "QBank" && (
        <AddQuestionDialog
          addHandler={addHandler}
          isEdit={false}
          title={"QBank"}
        />
      )}
      {title === "Mentor" && (
        <AddMentorDialog
          addHandler={addHandler}
          isEdit={false}
          title={"Mentor"}
          internFilter={internFilter}
          internDrpFilter={internDrpFilter}
        />
      )}
      {title === "Intern-Mentor" && (
        <AddMentorDialog
          addHandler={addHandler}
          isEdit={false}
          title={"Intern-Mentor"}
        />
      )}
      {title === "Tracking" && (
        <AddTrackingDialog
          addHandler={addHandler}
          isEdit={false}
          title={"Tracking"}
        />
      )}

      {title === "Remainder" && (
        <AddRemainderDialog
          addHandler={addHandler}
          isEdit={false}
          title={"Remainder"}
        />
      )}

      {numSelected > 0 ? (
        <Typography
          className={classes.title}
          color="inherit"
          variant="subtitle1"
        >
          {numSelected} selected
        </Typography>
      ) : (
        <Typography className={classes.title} variant="h7" id="tableTitle">
          {props.title.includes("Intern-") === true ? "" : props.title}
        </Typography>
      )}

      {title === "Mentor" && (
        <span
          style={{
            paddingRight: "1%",
            paddingTop: "10px",
            paddingBottom: "5px",
          }}
        >
          <FormControl style={{ minWidth: "111%" }}>
            <TextField
              select
              name="goalId"
              autoFocus
              variant="standard"
              size="small"
              margin="dense"
              // label="Goal"
              value={internFilter}
              InputProps={{
                className: classes.input,
              }}
              onChange={(id) => {
                setFilter(id.target.value);
                return setInternFilter(id.target.value);
              }}
            >
              <MenuItem value={"SELECT"}>Select All Intern</MenuItem>
              {availableInterns.map((e, i) => (
                <MenuItem value={e.id} key={i}>
                  {e.name}
                </MenuItem>
              ))}
            </TextField>
          </FormControl>
        </span>
      )}

      {numSelected > 0 ? (
        <Tooltip title="Delete">
          <IconButton
            aria-label="delete"
            onClick={() => deleteHandler(deleteInfo)}
          >
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      ) : (
        <GlobalFilter
          preGlobalFilteredRows={preGlobalFilteredRows}
          globalFilter={globalFilter}
          setGlobalFilter={setGlobalFilter}
        />
      )}

      {numSelected === 1 ? (
        <Tooltip title="Edit">
          <IconButton aria-label="delete" onClick={editHandler}>
            <EditIcon />
          </IconButton>
        </Tooltip>
      ) : (
        ""
      )}
    </Toolbar>
  );
};

// TableToolbar.propTypes = {
//   numSelected: PropTypes.number.isRequired,
//   addHandler: PropTypes.func.isRequired,
//   deleteHandler: PropTypes.func.isRequired,
//   editHandler: PropTypes.func.isRequired,
//   setGlobalFilter: PropTypes.func.isRequired,
//   preGlobalFilteredRows: PropTypes.array.isRequired,
//   globalFilter: PropTypes.string.isRequired,
// };

const mapStateToProps = (state) => {
  return {
    availableGoals: availableGoals(state),
    availableInterns: availableInterns(state),
    parentGoal: state.goal.selectedGoal,
    availableMentors: state.mentor.mentors,
    state: state,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    sendMsg: (x, id) => {
      if (x === "Goal") {
        dispatch(selectedGoal(id));
      } else if (x === "Plan") {
        dispatch(selectedPlan(id));
        // dispatch(selectedGoal(-1));
      } else if (x === "Intern-Plan") {
        dispatch(selectedManageInternPlan(id));
      }
    },
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(TableToolbar);
