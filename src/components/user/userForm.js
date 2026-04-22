import { Button, TextField } from "@material-ui/core";
import FormControl from "@material-ui/core/FormControl";
import InputLabel from "@material-ui/core/InputLabel";
import MenuItem from "@material-ui/core/MenuItem";
import DialogContentText from "@material-ui/core/DialogContentText";
import Select from "@material-ui/core/Select";
import { makeStyles } from "@material-ui/core/styles";
import React, { useRef } from "react";
import DetailedUser from "./DetailedUser";

const useStyles = makeStyles((theme) => ({
  // form: {
  //   display: "flex",
  //   flexDirection: "column",
  //   margin: "auto",
  //   width: "fit-content",
  // },
  // formControl: {
  //   marginTop: theme.spacing(1),
  //   minWidth: 120,
  // },
  // selectEmpty: {
  //   marginTop: theme.spacing(2),
  // },
  input: {
    // backgroundColor: "#dcebec",
  },
}));

//https://codesandbox.io/s/vxv6Q4z5?file=/index.js yup validation over here...
const UserForm = (props) => {
  const {
    values,
    handleChange,
    handleBlur,
    errors,
    touched,
    handleClose,
    isEdit,
    isView,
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
              Create New User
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
              Edit User Information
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
                    <label>User Id * : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      type="text"
                      name="userEmail"
                      className="form__input"
                      placeholder="Unique Email"
                      variant="outlined"
                      margin="dense"
                      size="medium"
                      required
                      value={values.userEmail}
                      InputProps={{
                        className: classes.input,
                      }}
                      disabled={isView || isEdit}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.userEmail && Boolean(errors.userEmail)}
                      helperText={
                        errors.userEmail ? `${errors.userEmail}` : null
                      }
                    />
                  </td>
                </tr>

                {/* <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Primary Email * : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      type="text"
                      name="userEmail"
                      placeholder="Primary Email"
                      className="form__input"
                      placeholder="Primary Email"
                      variant="outlined"
                      size="medium"
                      margin="dense"
                      required
                      value={values.userEmail || ""}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.userEmail && errors.userEmail}
                      helperText={
                        errors.userEmail ? `${errors.userEmail}` : null
                      }
                      InputProps={{
                        className: classes.input,
                      }}
                      disabled={isView || isEdit}
                    />
                  </td>
                </tr> */}

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>User Password *: </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      type="text"
                      name="userPassword"
                      className="form__input"
                      placeholder="Password"
                      variant="outlined"
                      size="medium"
                      margin="dense"
                      required
                      InputProps={{
                        className: classes.input,
                      }}
                      disabled={isView}
                      value={values.userPassword}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.userPassword && errors.userPassword}
                      helperText={
                        errors.userPassword ? `${errors.userPassword}` : null
                      }
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>First Name * : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      type="text"
                      name="userFirstName"
                      className="form__input"
                      placeholder="First Name"
                      variant="outlined"
                      size="medium"
                      margin="dense"
                      required
                      value={values.userFirstName || ""}
                      InputProps={{
                        className: classes.input,
                      }}
                      disabled={isView}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.userFirstName && errors.userFirstName}
                      helperText={
                        errors.userFirstName ? `${errors.userFirstName}` : null
                      }
                    />
                  </td>
                </tr>
                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Last Name * : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      type="text"
                      name="userLastName"
                      placeholder="Last Name"
                      variant="outlined"
                      size="medium"
                      margin="dense"
                      required
                      value={values.userLastName || ""}
                      InputProps={{
                        className: classes.input,
                      }}
                      disabled={isView}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.userLastName && errors.userLastName}
                      helperText={
                        errors.userLastName ? `${errors.userLastName}` : null
                      }
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Primary Phone * : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      type="tel"
                      name="userPrimaryPhone"
                      placeholder="Primary Phone"
                      className="form__input"
                      variant="outlined"
                      size="medium"
                      required
                      margin="dense"
                      value={values.userPrimaryPhone || ""}
                      InputProps={{
                        className: classes.input,
                      }}
                      disabled={isView}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={
                        touched.userPrimaryPhone && errors.userPrimaryPhone
                      }
                      helperText={
                        errors.userPrimaryPhone
                          ? `${errors.userPrimaryPhone}`
                          : null
                      }
                    />
                  </td>
                </tr>
                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>User Role * : </label>
                  </td>
                  <td>
                    <FormControl style={{ minWidth: "226px" }}>
                      <TextField
                        select
                        name="userRole"
                        autoFocus
                        required
                        // fullWidth={true}
                        variant="outlined"
                        margin="dense"
                        value={values.userRole || "SELECT"}
                        InputProps={{
                          className: classes.input,
                        }}
                        disabled={isView}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={
                          touched.userRole && errors.userRole
                          // && values.userRole !== "SELECT"
                        }
                        helperText={
                          errors.userRole ? `${errors.userRole}` : null
                        }
                      >
                        {(values.userRole === undefined ||
                          values.userRole === "") && (
                          <MenuItem value={"SELECT"}>Select User Role</MenuItem>
                        )}
                        <MenuItem value={"Mentor"}>Mentor</MenuItem>
                        <MenuItem value={"Sadmin"}>Sadmin</MenuItem>
                        <MenuItem value={"Tech-Supervisor"}>
                          Technical Supervisor
                        </MenuItem>
                        <MenuItem value={"Counselor"}>counselor</MenuItem>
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
                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>User Location * : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      type="text"
                      name="userLocation"
                      placeholder="User Location"
                      variant="outlined"
                      size="medium"
                      margin="dense"
                      required
                      className="form__input"
                      value={values.userLocation}
                      InputProps={{
                        className: classes.input,
                      }}
                      disabled={isView}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={
                        touched.userLocation && Boolean(errors.userLocation)
                      }
                      helperText={
                        errors.userLocation ? `${errors.userLocation}` : null
                      }
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Reset Question 1 * : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      type="text"
                      name="resetQuestion1"
                      placeholder="Reset Question 1"
                      variant="outlined"
                      size="medium"
                      margin="dense"
                      required
                      className="form__input"
                      value={values.resetQuestion1 || ""}
                      InputProps={{
                        className: classes.input,
                      }}
                      disabled={isView}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.resetQuestion1 && errors.resetQuestion1}
                      helperText={
                        errors.resetQuestion1
                          ? `${errors.resetQuestion1}`
                          : null
                      }
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Reset Question 2 * : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      type="text"
                      name="resetQuestion2"
                      placeholder="Reset Question 2"
                      variant="outlined"
                      size="medium"
                      margin="dense"
                      required
                      className="form__input"
                      value={values.resetQuestion2 || ""}
                      InputProps={{
                        className: classes.input,
                      }}
                      disabled={isView}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.resetQuestion2 && errors.resetQuestion2}
                      helperText={
                        errors.resetQuestion2
                          ? `${errors.resetQuestion2}`
                          : null
                      }
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Reset Ans 1 * : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      type="text"
                      name="resetans1"
                      placeholder="Reset Answer 1"
                      variant="outlined"
                      size="medium"
                      margin="dense"
                      required
                      className="form__input"
                      value={values.resetans1 || ""}
                      InputProps={{
                        className: classes.input,
                      }}
                      disabled={isView}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.resetans1 && errors.resetans1}
                      helperText={
                        errors.resetans1 ? `${errors.resetans1}` : null
                      }
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Reset Ans 2 * : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      type="text"
                      name="resetans2"
                      placeholder="Reset Answer 2"
                      variant="outlined"
                      size="medium"
                      required
                      margin="dense"
                      className="form__input"
                      value={values.resetans2 || ""}
                      InputProps={{
                        className: classes.input,
                      }}
                      disabled={isView}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.resetans2 && errors.resetans2}
                      helperText={
                        errors.resetans2 ? `${errors.resetans2}` : null
                      }
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Secondary Phone : </label>
                  </td>
                  <td className="candidate-align">
                    {" "}
                    <TextField
                      type="tel"
                      name="userSecondaryPhone"
                      placeholder="Secondary Phone"
                      className="form__input"
                      variant="outlined"
                      size="medium"
                      margin="dense"
                      value={values.userSecondaryPhone || ""}
                      InputProps={{
                        className: classes.input,
                      }}
                      disabled={isView}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={
                        touched.userSecondaryPhone && errors.userSecondaryPhone
                      }
                      helperText={
                        errors.userSecondaryPhone
                          ? `${errors.userSecondaryPhone}`
                          : null
                      }
                    />
                  </td>
                </tr>
              </tbody>
            </table>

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
        <DetailedUser isEdit={isEdit} isView={isView} values={values} />
      )}
    </>
  );
};

export default UserForm;
