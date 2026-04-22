import { Button, FormControlLabel, FormControl } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import Switch from "@material-ui/core/Switch";
import TextField from "@material-ui/core/TextField";
import React from "react";
import "./../../styles/candidate.css";
import DetailedRemainder from "./DetailedRemainder";

//styles for the form
const useStyles = makeStyles((theme) => ({
  root: {
    "& .MuiTextField-root": {
      // margin: theme.spacing(1),
      width: "30ch",
    },
  },
}));

const RemainderForm = ({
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
        <div style={{ alignContent: "center", backgroundColor: "#f6f7f7" }}>
          {isEdit === false && isView === false && (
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
              Create Remainder Information
            </h3>
          )}
          {isEdit === true && isView === false && (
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
              Edit Remainder Information
            </h3>
          )}
          {isView === true && (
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
              View Remainder Information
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
                    <label>Short Description * : </label>
                  </td>

                  <td className="candidate-align ">
                    <TextField
                      name="shortDescription"
                      placeholder="Short Description"
                      size="medium"
                      margin="dense"
                      required
                      error={
                        touched.shortDescriptiom &&
                        Boolean(errors.shortDescription)
                      }
                      variant="outlined"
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

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Long Description : </label>
                  </td>

                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      name="longDescription"
                      placeholder="Minimum Duration"
                      size="medium"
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
                    <label>Email : </label>
                  </td>

                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      id="email"
                      name="email"
                      placeholder="Email"
                      size="medium"
                      margin="dense"
                      error={touched.email && Boolean(errors.email)}
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      helperText={errors.email ? `${errors.email}` : null}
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
                    <label>Deadline *: </label>
                  </td>

                  <td className="candidate-align">
                    <FormControl style={{ minWidth: "226px" }}>
                      <TextField
                        type="date"
                        variant="outlined"
                        name="deadline"
                        size="medium"
                        margin="dense"
                        error={touched.deadline && Boolean(errors.deadline)}
                        value={values.deadline}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        InputLabelProps={{
                          shrink: true,
                        }}
                      />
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
        <DetailedRemainder isEdit={isEdit} isView={isView} values={values} />
      )}
    </>
  );
};

export default RemainderForm;
