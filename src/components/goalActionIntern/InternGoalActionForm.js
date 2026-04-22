import React from "react";
import { Button, FormControlLabel, FormControl } from "@material-ui/core";
import MenuItem from "@material-ui/core/MenuItem";
import TextField from "@material-ui/core/TextField";
import { makeStyles } from "@material-ui/core/styles";
import DetailedGoalAction from "./DetailedInternGoalAction";
import DialogContent from "@material-ui/core/DialogContent";
import Switch from "@material-ui/core/Switch";
import moment from "moment";

const ActionForm = (props) => {
  const {
    values,
    handleChange,
    handleBlur,
    errors,
    touched,
    handleOpen,
    isEdit,
    isView,
    handleClose,
    handleAdd,
  } = props;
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
          {/* {isEdit === false && isView === false && (
            <h3
              style={{
                alignContent: "center",
                color: "#000000c7",
                paddingTop: "30px",
                marginLeft: "30%",
                marginRight: "30%",
                paddingLeft: "95px",
              }}
            >
              Create Action Information
            </h3>
          )} */}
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
              Edit Intern Action Information
            </h3>
          )}
          <div>
            <table
              className="table table-bordered"
              style={{ cellSpacing: "3px", width: "40%", float: "left" }}
            >
              <tbody>
                <tr></tr>
                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Action Name : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      name="name"
                      // label="Program Name"
                      size="medium"
                      margin="dense"
                      placeholder="Activity Name"
                      required
                      error={touched.name && Boolean(errors.name)}
                      variant="outlined"
                      value={values.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Sequence No : </label>
                  </td>
                  <td className="candidate-align ">
                    <TextField
                      id="seqNo"
                      name="seqNo"
                      // label="Sequence No"
                      size="medium"
                      margin="dense"
                      placeholder="Sequence No"
                      required
                      error={touched.seqNo && Boolean(errors.seqNo)}
                      value={values.seqNo}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      variant="outlined"
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Activity Type : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      name="type"
                      // label="Activity Type"
                      placeholder="Activity Type"
                      size="medium"
                      margin="dense"
                      error={touched.type && Boolean(errors.type)}
                      value={values.type}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Deadline : </label>
                  </td>
                  <td>
                    <FormControl style={{ minWidth: 225 }}>
                      <TextField
                        type="date"
                        variant="outlined"
                        name="deadline"
                        placeholder="deadline"
                        size="medium"
                        margin="dense"
                        error={touched.deadline && Boolean(errors.deadline)}
                        value={
                          values.deadline !== undefined
                            ? moment(values.deadline)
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
                    <label>Submitted Date : </label>
                  </td>
                  <td>
                    <FormControl style={{ minWidth: 225 }}>
                      <TextField
                        type="date"
                        variant="outlined"
                        name="submittedDate"
                        placeholder="Start Date"
                        size="medium"
                        margin="dense"
                        error={
                          touched.submittedDate && Boolean(errors.submittedDate)
                        }
                        value={
                          values.submittedDate !== undefined
                            ? moment(values.submittedDate)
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
                    <label>Short Comments : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      name="shortDescription"
                      placeholder="Short Description"
                      size="medium"
                      margin="dense"
                      error={
                        touched.shortDescription &&
                        Boolean(errors.shortDescription)
                      }
                      value={values.shortDescription}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </td>
                </tr>
              </tbody>
            </table>

            <table
              className="table table-bordered"
              style={{ cellSpacing: "3", width: "60%", float: "right" }}
            >
              <tbody>
                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Long Description : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      name="longDescription"
                      // label="Activity Long Description"
                      placeholder="Activity Long Description"
                      multiline
                      rows={4}
                      fullWidth
                      margin="dense"
                      error={
                        touched.longDescription &&
                        Boolean(errors.longDescription)
                      }
                      value={values.longDescription}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Activity Progress : </label>
                  </td>
                  <td>
                    <FormControl style={{ minWidth: "226px" }}>
                      <TextField
                        select
                        name="progress"
                        autoFocus
                        required
                        // fullWidth={true}
                        variant="outlined"
                        margin="dense"
                        value={values.progress || "SELECT"}
                        disabled={isView}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={
                          touched.progress && errors.progress
                          // && values.userRole !== "SELECT"
                        }
                        helperText={
                          errors.progress ? `${errors.progress}` : null
                        }
                      >
                        {(values.progress === undefined ||
                          values.progress === "") && (
                          <MenuItem value={"SELECT"}>
                            Select Activity Progress
                          </MenuItem>
                        )}
                        <MenuItem value={"Not Started"}>Not Started</MenuItem>
                        <MenuItem value={"In Progress"}>In Progress</MenuItem>
                        <MenuItem value={"Completed"}>Completed</MenuItem>
                        <MenuItem value={"Not Completed"}>In-Complete</MenuItem>
                        <MenuItem value={"Over-due"}>Over-due</MenuItem>
                      </TextField>
                    </FormControl>
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Status Flag : </label>
                  </td>
                  <td className="candidate-align">
                    <FormControlLabel
                      control={
                        <Switch
                          checked={values.status}
                          variant="outlined"
                          name="status"
                          size="medium"
                          margin="dense"
                          error={touched.status && Boolean(errors.status)}
                          onChange={handleChange}
                          onBlur={handleBlur}
                        ></Switch>
                      }
                      label="Activity Status Flag"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <br></br>
          <div
            style={{ marginTop: "18%", float: "right", paddingLeft: "40px" }}
          >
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
        <DetailedGoalAction isEdit={isEdit} isView={isView} values={values} />
      )}
    </>
  );
};

export default ActionForm;
