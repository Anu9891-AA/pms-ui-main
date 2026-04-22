import React from "react";
import { Button, FormControl } from "@material-ui/core";
import TextField from "@material-ui/core/TextField";
import DetailedIntern from "./DetailedIntern";
import { makeStyles } from "@material-ui/core/styles";
import DialogContent from "@material-ui/core/DialogContent";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Switch from "@material-ui/core/Switch";
import MenuItem from "@material-ui/core/MenuItem";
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

const InternForm = (props) => {
  const {
    values,
    handleChange,
    supervisorList,
    availableGoals,
    availableMentors,
    availableCouncillors,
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
      {/* <pre> {JSON.stringify(values, null, 2)}</pre> */}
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
              Register New Intern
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
              Edit Intern Information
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
                    <label>First Name * : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      id="firstName"
                      name="firstName"
                      placeholder="First Name"
                      size="medium"
                      margin="dense"
                      required
                      error={touched.firstName && Boolean(errors.firstName)}
                      variant="outlined"
                      value={values.firstName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      helperText={
                        errors.firstName ? `${errors.firstName}` : null
                      }
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Email * : </label>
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

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Date of Birth : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      name="dob"
                      placeholder="Date of Birth"
                      size="medium"
                      margin="dense"
                      disabled={true}
                      error={touched.dob && Boolean(errors.dob)}
                      value={values.dob}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Address : </label>
                  </td>

                  <td className="candidate-align">
                    <FormControl style={{ minWidth: "226px" }}>
                      <TextField
                        variant="outlined"
                        id="address"
                        name="address"
                        placeholder="Address"
                        fullWidth
                        size="medium"
                        margin="dense"
                        multiline
                        rows={4}
                        error={touched.address && Boolean(errors.address)}
                        value={values.address}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                    </FormControl>
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>State : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      id="state"
                      name="state"
                      placeholder="state"
                      size="medium"
                      margin="dense"
                      error={touched.state && Boolean(errors.state)}
                      value={values.state}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Country : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      id="country"
                      name="country"
                      placeholder="Country"
                      size="medium"
                      margin="dense"
                      error={touched.country && Boolean(errors.country)}
                      value={values.country}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Intern Start Date * : </label>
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
                        required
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
                        helperText={
                          errors.startDate ? `${errors.startDate}` : null
                        }
                      />
                    </FormControl>
                  </td>
                </tr>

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
            <table
              className="table table-bordered"
              style={{ cellSpacing: "3px", width: "50%", float: "right" }}
            >
              <tbody>
                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Last Name * : </label>
                  </td>
                  <td className="candidate-align ">
                    <TextField
                      id="lastName"
                      name="lastName"
                      placeholder="Last Name"
                      size="medium"
                      margin="dense"
                      required
                      error={touched.lastName && Boolean(errors.lastName)}
                      value={values.lastName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      variant="outlined"
                      helperText={errors.lastName ? `${errors.lastName}` : null}
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Phone : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      id="mobileNumber"
                      name="phone"
                      placeholder="Phone"
                      size="medium"
                      margin="dense"
                      error={touched.phone && Boolean(errors.phone)}
                      value={values.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      helperText={errors.phone ? `${errors.phone}` : null}
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>SSN : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      name="ssn"
                      placeholder="Social Security"
                      size="medium"
                      margin="dense"
                      disabled={true}
                      error={touched.ssn && Boolean(errors.ssn)}
                      value={values.ssn}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>City : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      id="city"
                      name="city"
                      placeholder="city"
                      size="medium"
                      margin="dense"
                      error={touched.city && Boolean(errors.city)}
                      value={values.city}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Zipcode : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      id="zipcode"
                      name="zipcode"
                      placeholder="Zipcode"
                      size="medium"
                      margin="dense"
                      error={touched.zipcode && Boolean(errors.zipcode)}
                      value={values.zipcode}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Skype Id : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      variant="outlined"
                      id="currentEmployerName"
                      name="skypeId"
                      placeholder="Skype Id"
                      size="medium"
                      margin="dense"
                      error={touched.skypeId && Boolean(errors.skypeId)}
                      value={values.skypeId}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Career Goal * : </label>
                  </td>

                  <td>
                    <FormControl style={{ minWidth: 225 }}>
                      <TextField
                        select
                        name="goalId"
                        autoFocus
                        required
                        variant="outlined"
                        margin="dense"
                        value={values.goalId || "SELECT"}
                        InputProps={
                          {
                            // className: classes.input,
                          }
                        }
                        disabled={isView || isEdit}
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
                    </FormControl>
                  </td>
                </tr>
                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Intern End Date * : </label>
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
                        helperText={errors.endDate ? `${errors.endDate}` : null}
                      />
                    </FormControl>
                  </td>
                </tr>

                {/* <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Mentor Name : </label>
                  </td>
                  <td className="candidate-align">
                    <FormControl style={{ minWidth: 225 }}>
                      <TextField
                        select
                        name="mentorName"
                        autoFocus
                        variant="outlined"
                        margin="dense"
                        placeholder="Mentor Name"
                        required
                        size="medium"
                        value={values.mentorName || "SELECT"}
                        InputProps={{
                          className: classes.input,
                        }}
                        disabled={isView}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={
                          touched.mentorName &&
                          errors.mentorName &&
                          values.mentorName !== "SELECT"
                        }
                        helperText={
                          errors.mentorName ? `${errors.mentorName}` : null
                        }
                      >
                        {(values.mentorName === undefined ||
                          values.mentorName === "" ||
                          values.mentorName === null) && (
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
                    <label>Tech Supervisor : </label>
                  </td>
                  <td className="candidate-align">
                    <FormControl style={{ minWidth: 225 }}>
                      <TextField
                        select
                        name="techSupervisor"
                        autoFocus
                        variant="outlined"
                        margin="dense"
                        placeholder="Tech Supervisor"
                        required
                        size="medium"
                        value={values.techSupervisor || "SELECT"}
                        InputProps={{
                          className: classes.input,
                        }}
                        disabled={isView}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={
                          touched.techSupervisor &&
                          errors.techSupervisor &&
                          values.techSupervisor !== "SELECT"
                        }
                        helperText={
                          errors.techSupervisor
                            ? `${errors.techSupervisor}`
                            : null
                        }
                      >
                        {(values.techSupervisor === undefined ||
                          values.techSupervisor === "" ||
                          values.techSupervisor === null) && (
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
                </tr> */}
              </tbody>
            </table>
            <div style={{ marginTop: "25%", float: "right" }}>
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
        <DetailedIntern
          isEdit={isEdit}
          isView={isView}
          values={values}
          availableGoals={availableGoals}
          availableMentors={availableMentors}
          techSupervisor={supervisorList}
        />
        // <div>Yet to be developed...</div>
      )}
    </>
  );
};

export default InternForm;
