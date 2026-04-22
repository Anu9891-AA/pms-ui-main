import React from "react";
import { Button, FormControl } from "@material-ui/core";
import TextField from "@material-ui/core/TextField";
import DetailedGoal from "./DetailedInternGoal";
import { makeStyles } from "@material-ui/core/styles";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import DialogContent from "@material-ui/core/DialogContent";
import Switch from "@material-ui/core/Switch";
import MenuItem from "@material-ui/core/MenuItem";
import "./../../styles/candidate.css";
import moment from "moment";

//styles for the form
const useStyles = makeStyles((theme) => ({
  root: {
    "& .MuiTextField-root": {
      // margin: theme.spacing(1),
      width: "30ch",
    },
  },
}));

const InternGoalForm = ({
  values,
  supervisorList,
  availableGoals,
  availableMentors,
  availableCouncillors,
  handleChange,
  handleBlur,
  errors,
  touched,
  handleOpen,
  isEdit,
  isView,
  handleClose,
  handleAdd,
}) => {
  const classes = useStyles();
  return (
    <>
      {isView !== true ? (
        <div
          style={{
            alignContent: "center",
            // backgroundColor: "#f6f7f7",
            marginBottom: "30%",
          }}
        >
          {isEdit === false && isView === false && (
            <h3
              style={{
                alignContent: "center",
                color: "#000000c7",
                // paddingTop: "30px",
                // marginLeft: "30%",
                // marginRight: "30%",
                paddingLeft: "355px",
              }}
            >
              Create Goal Information
            </h3>
          )}
          {isEdit === true && isView === false && (
            <h3
              style={{
                alignContent: "center",
                color: "#000000c7",
                // paddingTop: "30px",
                // marginLeft: "30%",
                // marginRight: "30%",
                paddingLeft: "355px",
              }}
            >
              Edit Intern Goal Information
            </h3>
          )}
          <div>
            <table
              className="table table-bordered"
              style={{ cellSpacing: "3px", width: "50%", float: "left" }}
            >
              <tbody>
                <tr></tr>
                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Goal Name : </label>
                  </td>

                  <td className="candidate-align ">
                    <TextField
                      name="goalName"
                      placeholder="Goal Name"
                      size="medium"
                      margin="dense"
                      required
                      error={touched.goalName && Boolean(errors.goalName)}
                      variant="outlined"
                      value={values.goalName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      helperText={errors.goalName ? `${errors.goalName}` : null}
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Goal Description : </label>
                  </td>

                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      name="gpa;Description"
                      placeholder="Goal Description"
                      size="medium"
                      margin="dense"
                      error={
                        touched.goalDescription &&
                        Boolean(errors.goalDescription)
                      }
                      value={values.goalDescription}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      helperText={
                        errors.goalDescription
                          ? `${errors.goalDescription}`
                          : null
                      }
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Start Date : </label>
                  </td>
                  <td>
                    <FormControl style={{ minWidth: 225 }}>
                      <TextField
                        type="date"
                        variant="outlined"
                        name="startDate"
                        placeholder="Start Date"
                        size="medium"
                        margin="dense"
                        error={touched.startDate && Boolean(errors.startDate)}
                        value={
                          values.startDate !== undefined
                            ? moment(values.startDate)
                                .format("YYYY-MM-DD")
                                .toString()
                            : ""
                        }
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                    </FormControl>
                  </td>
                </tr>
                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>End Date : </label>
                  </td>
                  <td>
                    <FormControl style={{ minWidth: 225 }}>
                      <TextField
                        type="date"
                        variant="outlined"
                        name="endDate"
                        placeholder="End Date"
                        size="medium"
                        margin="dense"
                        error={touched.endDate && Boolean(errors.endDate)}
                        value={
                          values.endDate !== undefined
                            ? moment(values.endDate)
                                .format("YYYY-MM-DD")
                                .toString()
                            : ""
                        }
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                    </FormControl>
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Short Description : </label>
                  </td>

                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      name="goalDescription"
                      placeholder="Goal Short Desc"
                      size="medium"
                      margin="dense"
                      error={
                        touched.goalDescription &&
                        Boolean(errors.goalDescription)
                      }
                      value={values.goalDescription}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      helperText={
                        errors.goalDescription
                          ? `${errors.goalDescription}`
                          : null
                      }
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Mentor Name : </label>
                  </td>
                  <td className="candidate-align">
                    <FormControl style={{ minWidth: 225 }}>
                      <TextField
                        select
                        name="mentor"
                        autoFocus
                        variant="outlined"
                        margin="dense"
                        placeholder="Mentor Name"
                        required
                        size="medium"
                        value={values.mentor || "SELECT"}
                        InputProps={{
                          className: classes.input,
                        }}
                        disabled={isView}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={
                          touched.mentor &&
                          errors.mentor &&
                          values.mentor !== "SELECT"
                        }
                        helperText={errors.mentor ? `${errors.mentor}` : null}
                      >
                        {(values.mentor === undefined ||
                          values.mentor === "" ||
                          values.mentor === null) && (
                          <MenuItem value={"SELECT"}>Select Mentor</MenuItem>
                        )}
                        {availableMentors.map((e, i) => (
                          <MenuItem value={e.id} key={i}>
                            {e.mentorName}
                          </MenuItem>
                        ))}
                      </TextField>
                    </FormControl>
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Supervisor : </label>
                  </td>
                  <td className="candidate-align">
                    <FormControl style={{ minWidth: 225 }}>
                      <TextField
                        select
                        name="supervisor"
                        autoFocus
                        variant="outlined"
                        margin="dense"
                        placeholder="Tech Supervisor"
                        required
                        size="medium"
                        value={values.supervisor || "SELECT"}
                        InputProps={{
                          className: classes.input,
                        }}
                        disabled={isView}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={
                          touched.supervisor &&
                          errors.supervisor &&
                          values.supervisor !== "SELECT"
                        }
                        helperText={
                          errors.supervisor ? `${errors.supervisor}` : null
                        }
                      >
                        {(values.supervisor === undefined ||
                          values.supervisor === "" ||
                          values.supervisor === null) && (
                          <MenuItem value={"SELECT"}>
                            Select Supervisor
                          </MenuItem>
                        )}
                        {supervisorList.map((e, i) => (
                          <MenuItem value={e.id} key={i}>
                            {e.supervisorname}
                          </MenuItem>
                        ))}
                      </TextField>
                    </FormControl>
                  </td>
                </tr>
              </tbody>
            </table>
            <table
              className="table table-bordered"
              style={{ cellSpacing: "3", width: "50%", float: "right" }}
            >
              <tbody>
                <tr></tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Councillor : </label>
                  </td>
                  <td className="candidate-align">
                    <FormControl style={{ minWidth: 225 }}>
                      <TextField
                        select
                        name="councillor"
                        autoFocus
                        variant="outlined"
                        margin="dense"
                        placeholder="Councillor Name"
                        required
                        size="medium"
                        value={values.councillor || "SELECT"}
                        InputProps={{
                          className: classes.input,
                        }}
                        disabled={isView}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={
                          touched.councillor &&
                          errors.councillor &&
                          values.councillor !== "SELECT"
                        }
                        helperText={
                          errors.councillor ? `${errors.councillor}` : null
                        }
                      >
                        {(values.councillor === undefined ||
                          values.councillor === "" ||
                          values.councillor === null) && (
                          <MenuItem value={"SELECT"}>
                            Select Councillor
                          </MenuItem>
                        )}
                        {availableCouncillors.map((e, i) => (
                          <MenuItem value={e.id} key={i}>
                            {e.councillorName}
                          </MenuItem>
                        ))}
                      </TextField>
                    </FormControl>
                  </td>
                </tr>
                {/* <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Technical Support : </label>
                  </td>
                  <td className="candidate-align">
                    <FormControl style={{ minWidth: 225 }}>
                      <TextField
                        select
                        name="techSupport"
                        autoFocus
                        variant="outlined"
                        margin="dense"
                        placeholder="Technical Support"
                        required
                        size="medium"
                        value={values.techSupport || "SELECT"}
                        InputProps={{
                          className: classes.input,
                        }}
                        disabled={isView}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={
                          touched.techSupport &&
                          errors.techSupport &&
                          values.techSupport !== "SELECT"
                        }
                        helperText={
                          errors.techSupport ? `${errors.techSupport}` : null
                        }
                      >
                        {(values.techSupport === undefined ||
                          values.techSupport === "" ||
                          values.techSupport === null) && (
                          <MenuItem value={"SELECT"}>
                            Select TechSupport
                          </MenuItem>
                        )}
                        <MenuItem value={"tech1"}>Tech1</MenuItem>
                        <MenuItem value={"tech2"}>Tech2</MenuItem>
                        <MenuItem value={"tech3"}>Tech3</MenuItem>
                      </TextField>
                    </FormControl>
                  </td>
                </tr> */}

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Status : </label>
                  </td>
                  <td className="candidate-align">
                    {/* <TextField
                      variant="outlined"
                      name="flag"
                      placeholder="Flag"
                      size="medium"
                      margin="dense"
                      error={touched.flag && Boolean(errors.flag)}
                      value={values.flag}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    /> */}

                    <FormControlLabel
                      control={
                        <Switch
                          checked={values.status}
                          onChange={handleChange}
                          name="status"
                          color="primary"
                        />
                      }
                      label="Active/InActive"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <br></br>

          <div style={{ marginTop: "18%", float: "right" }}>
            <Button type="submit" variant="outlined" color="primary">
              Submit
            </Button>{" "}
            <Button
              variant="outlined"
              color="primary"
              onClick={() => {
                handleClose();
              }}
            >
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <DetailedGoal isEdit={isEdit} isView={isView} values={values} />
      )}
    </>
  );
};

export default InternGoalForm;
