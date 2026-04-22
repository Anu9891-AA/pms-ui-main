import React from "react";
import {
  Button,
  FormControlLabel,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
} from "@material-ui/core";
import TextField from "@material-ui/core/TextField";
import { makeStyles } from "@material-ui/core/styles";
import DetailedMentor from "./DetailedMentor";
import DialogContent from "@material-ui/core/DialogContent";
import Switch from "@material-ui/core/Switch";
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

const MentorForm = ({
  values,
  availableInterns,
  availableMentors,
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
            backgroundColor: "#f6f7f7",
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
              Create Intern Mentor Minutes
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
              Edit Intern Mentor Minutes
            </h3>
          )}
          <div>
            <table
              className="table table-bordered"
              style={{ cellSpacing: "3px", width: "50%", float: "left" }}
            >
              <tbody>
                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Intern * : </label>
                  </td>

                  <td>
                    <FormControl style={{ minWidth: 225 }}>
                      <TextField
                        select
                        name="internId"
                        autoFocus
                        required
                        variant="outlined"
                        margin="dense"
                        value={values.internId || "SELECT"}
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
                        helperText={
                          errors.internId ? `${errors.internId}` : null
                        }
                      >
                        {(values.internId === undefined ||
                          values.internId === "") && (
                          <MenuItem value={"SELECT"}>Select Intern</MenuItem>
                        )}
                        {availableInterns.map((e, i) => (
                          <MenuItem value={e.id} key={i}>
                            {e.name}
                          </MenuItem>
                        ))}
                      </TextField>
                    </FormControl>
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Total Hours : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      name="totalHours"
                      placeholder="Total Meeting Hours"
                      variant="outlined"
                      size="medium"
                      margin="dense"
                      error={touched.totalHours && Boolean(errors.totalHours)}
                      value={values.totalHours}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </td>
                </tr>
                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Mentor * : </label>
                  </td>

                  <td>
                    <FormControl style={{ minWidth: 225 }}>
                      <TextField
                        select
                        name="mentor"
                        autoFocus
                        required
                        variant="outlined"
                        margin="dense"
                        value={values.mentor || "SELECT"}
                        InputProps={
                          {
                            // className: classes.input,
                          }
                        }
                        disabled={isView}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={
                          touched.mentor && errors.mentor
                          // && values.userRole !== "SELECT"
                        }
                        helperText={errors.mentor ? `${errors.mentor}` : null}
                      >
                        {(values.mentor === undefined ||
                          values.mentor === "") && (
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
                    <label>Comments * : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      name="description"
                      placeholder="Comments"
                      size="medium"
                      margin="dense"
                      fullWidth
                      multiline
                      rows={4}
                      required
                      error={touched.description && Boolean(errors.description)}
                      value={values.description}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      variant="outlined"
                      helperText={
                        errors.description ? `${errors.description}` : null
                      }
                    ></TextField>
                  </td>
                </tr>
              </tbody>
            </table>
            <table
              className="table table-bordered"
              style={{ cellSpacing: "3", width: "50%", float: "right" }}
            >
              <tbody>
                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Total Duration : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      name="totalDuration"
                      placeholder="Total Duration"
                      variant="outlined"
                      size="medium"
                      margin="dense"
                      error={
                        touched.totalDuration && Boolean(errors.totalDuration)
                      }
                      value={values.totalDuration}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </td>
                </tr>
                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Meeting Date * : </label>
                  </td>
                  <td>
                    <FormControl style={{ minWidth: 225 }}>
                      <TextField
                        type="date"
                        variant="outlined"
                        name="date"
                        placeholder="Date"
                        size="medium"
                        margin="dense"
                        error={touched.date && Boolean(errors.DetailedMentor)}
                        value={
                          values.date !== undefined
                            ? moment(values.date)
                                .format("YYYY-MM-DD")
                                .toString()
                            : ""
                        }
                        onChange={handleChange}
                        onBlur={handleBlur}
                        helperText={errors.date ? `${errors.date}` : null}
                      />
                    </FormControl>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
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
        <DetailedMentor isEdit={isEdit} isView={isView} values={values} />
      )}
    </>
  );
};

export default MentorForm;
