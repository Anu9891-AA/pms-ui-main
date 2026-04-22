import { Button, FormControlLabel, FormControl } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import Switch from "@material-ui/core/Switch";
import TextField from "@material-ui/core/TextField";
import React from "react";
import "./../../styles/candidate.css";
import DetailedGoal from "./DetailedGoal";

//styles for the form
const useStyles = makeStyles((theme) => ({
  root: {
    "& .MuiTextField-root": {
      // margin: theme.spacing(1),
      width: "30ch",
    },
  },
}));

const GoalForm = ({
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
              Edit Goal Information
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
                    <label>Goal Name * : </label>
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
                    <label>Minimum Duration : </label>
                  </td>

                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      name="minDuration"
                      placeholder="Duration in Months "
                      size="medium"
                      margin="dense"
                      error={touched.minDuration && Boolean(errors.minDuration)}
                      value={values.minDuration}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      helperText={
                        errors.minDuration ? `${errors.minDuration}` : null
                      }
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Maximum Duration : </label>
                  </td>

                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      id="maxDuration"
                      name="maxDuration"
                      placeholder="Duration in Months"
                      size="medium"
                      margin="dense"
                      error={touched.maxDuration && Boolean(errors.maxDuration)}
                      value={values.maxDuration}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      helperText={
                        errors.maxDuration ? `${errors.maxDuration}` : null
                      }
                    />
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
                    <label>Short Description * : </label>
                  </td>

                  <FormControl style={{ minWidth: "226px" }}>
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
                        helperText={
                          errors.shortDescription
                            ? `${errors.shortDescription}`
                            : null
                        }
                      />
                    </td>
                  </FormControl>
                </tr>
                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Long Description * : </label>
                  </td>

                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      id="longDescription"
                      name="longDescription"
                      placeholder="Goal Long Desc"
                      size="medium"
                      margin="dense"
                      fullWidth={true}
                      multiline
                      rows={4}
                      error={
                        touched.longDescription &&
                        Boolean(errors.longDescription)
                      }
                      value={values.longDescription}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      helperText={
                        errors.longDescription
                          ? `${errors.longDescription}`
                          : null
                      }
                    />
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
                          checked={values.goalStatus}
                          onChange={handleChange}
                          name="goalStatus"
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

          <div style={{ marginTop: "18%", float: "right", paddingLeft: "64%" }}>
            {/* <pre> {JSON.stringify(values, null, 2)}</pre>
            <pre> {JSON.stringify(errors, null, 2)}</pre> */}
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

export default GoalForm;
