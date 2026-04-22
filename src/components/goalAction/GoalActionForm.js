import React from "react";
import { Button, FormControlLabel, MenuItem } from "@material-ui/core";
import TextField from "@material-ui/core/TextField";
import { makeStyles } from "@material-ui/core/styles";
import DetailedGoalAction from "./DetailedGoalAction";
import DialogContent from "@material-ui/core/DialogContent";
import Switch from "@material-ui/core/Switch";

//styles for the form
const useStyles = makeStyles((theme) => ({
  root: {
    "& .MuiTextField-root": {
      // margin: theme.spacing(1),
      width: "30ch",
    },
  },
}));

const ActionForm = (props) => {
  const {
    values,
    availablePlans,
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
              Create Action Information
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
              Edit Action Information
            </h3>
          )}
          {isView === true && (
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
              View Action Information
            </h3>
          )}
          <div>
            <div></div>
            <table
              className="table table-bordered"
              style={{ cellSpacing: "3px", width: "40%", float: "left" }}
            >
              <tbody>
                <tr></tr>
                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Action Name * : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      id="name"
                      name="name"
                      size="medium"
                      margin="dense"
                      placeholder="Action Name"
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
                    <label>Action Type : </label>
                  </td>
                  <td className="candidate-align ">
                    <TextField
                      id="type"
                      name="type"
                      size="medium"
                      margin="dense"
                      placeholder="Type"
                      error={touched.type && Boolean(errors.type)}
                      value={values.type}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      variant="outlined"
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Sequence No * : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      name="seqNo"
                      placeholder="Sequence Number"
                      size="medium"
                      margin="dense"
                      error={touched.seqNo && Boolean(errors.seqNo)}
                      value={values.seqNo}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      helperText={errors.seqNo ? `${errors.seqNo}` : null}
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
                      id="shortDescription"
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
                    <label>Plan * : </label>
                  </td>

                  <td>
                    <TextField
                      select
                      name="planId"
                      autoFocus
                      required
                      fullWidth={true}
                      variant="outlined"
                      margin="dense"
                      value={values.planId || "SELECT"}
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
                      helperText={errors.planId ? `${errors.planId}` : null}
                    >
                      {(values.planId === undefined ||
                        values.planId === "") && (
                        <MenuItem value={"SELECT"}>Select Plan</MenuItem>
                      )}
                      {availablePlans.map((e, i) => (
                        <MenuItem value={e.id} key={i}>
                          {e.planName}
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
                      placeholder="Action Long Description"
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
                    <label>Min Duration : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      name="minimumDuration"
                      placeholder="Duration in Months"
                      size="medium"
                      margin="dense"
                      value={values.minimumDuration}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </td>
                </tr>
                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Max Duration : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      name="maximumDuration"
                      placeholder="Duration in Months"
                      size="medium"
                      margin="dense"
                      value={values.maximumDuration}
                      onChange={handleChange}
                      onBlur={handleBlur}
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
                        ></Switch>
                      }
                      label="Active/InActive"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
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
        </div>
      ) : (
        <DetailedGoalAction isEdit={isEdit} isView={isView} values={values} />
      )}
    </>
  );
};

export default ActionForm;
