import React from "react";
import {
  Button,
  FormControlLabel,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
} from "@material-ui/core";
import DetailedPlan from "./DetailedPlan";
import TextField from "@material-ui/core/TextField";
import { makeStyles } from "@material-ui/core/styles";
import DialogContent from "@material-ui/core/DialogContent";
import Switch from "@material-ui/core/Switch";

const PlanForm = ({
  values,
  availableGoals,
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
              Create Plan Information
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
              Edit Plan Information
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
                    <label>Plan Name * : </label>
                  </td>

                  <td className="candidate-align ">
                    <TextField
                      name="name"
                      placeholder="Plan Name"
                      size="medium"
                      margin="dense"
                      required
                      error={touched.name && Boolean(errors.name)}
                      variant="outlined"
                      value={values.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      helperText={errors.name ? `${errors.name}` : null}
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Plan Level * : </label>
                  </td>

                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      name="level"
                      placeholder="Plan Level No"
                      size="medium"
                      margin="dense"
                      error={touched.level && Boolean(errors.level)}
                      value={values.level}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      helperText={errors.level ? `${errors.level}` : null}
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Plan Scope : </label>
                  </td>

                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      name="scope"
                      placeholder="Plan Scope"
                      size="medium"
                      margin="dense"
                      error={touched.scope && Boolean(errors.scope)}
                      value={values.scope}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      helperText={errors.scope ? `${errors.scope}` : null}
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Short Description * : </label>
                  </td>

                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      name="shortDescription"
                      placeholder="Plan Short Desc"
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
                </tr>
              </tbody>
            </table>
            <table
              className="table table-bordered"
              style={{ cellSpacing: "3", width: "60%", float: "right" }}
            >
              <tbody>
                <tr></tr>
                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Goal * : </label>
                  </td>

                  <td>
                    <TextField
                      select
                      name="goalId"
                      autoFocus
                      required
                      fullWidth={true}
                      variant="outlined"
                      margin="dense"
                      value={values.goalId || "SELECT"}
                      InputProps={
                        {
                          // className: classes.input,
                        }
                      }
                      disabled={isView}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={
                        touched.userRole && errors.userRole
                        // && values.userRole !== "SELECT"
                      }
                      helperText={errors.goalId ? `${errors.goalId}` : null}
                    >
                      {(values.goalId === undefined ||
                        values.goalId === "") && (
                        <MenuItem value={"SELECT"}>Select Goal</MenuItem>
                      )}
                      {availableGoals.map((e, i) => (
                        <MenuItem value={e.id} key={i}>
                          {e.goalName}
                        </MenuItem>
                      ))}
                    </TextField>
                  </td>
                </tr>
                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Long Description * : </label>
                  </td>

                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      name="longDescription"
                      placeholder="Plan Long Desc"
                      fullWidth
                      size="medium"
                      margin="dense"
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
        <DetailedPlan isEdit={isEdit} isView={isView} values={values} />
      )}
    </>
  );
};

export default PlanForm;
