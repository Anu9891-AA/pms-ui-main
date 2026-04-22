import {
  Button,
  FormControl,
  FormControlLabel,
  Switch,
  TextField,
  MenuItem,
} from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import React from "react";
import DetailedLov from "./DetailedLov";

const useStyles = makeStyles((theme) => ({
  input: {
    // backgroundColor: "#dcebec",
  },
}));

const LovForm = (props) => {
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
                color: "#606468",
                // paddingTop: "30px",
                // marginLeft: "30%",
                // marginRight: "30%",
                paddingLeft: "355px",
              }}
            >
              Add List Of Value
            </h3>
          )}
          {isEdit === true && isView === false && (
            <h3
              style={{
                alignContent: "center",
                color: "#606468",
                paddingLeft: "355px",
              }}
            >
              Edit List Of Value
            </h3>
          )}
          {isView === true && (
            <h3
              style={{
                alignContent: "center",
                color: "#606468",
                // paddingTop: "30px",
                // marginLeft: "30%",
                // marginRight: "30%",
                paddingLeft: "10px",
              }}
            >
              View List Of Value
            </h3>
          )}
          <div style={{ alignContent: "center", backgroundColor: "#f6f7f7" }}>
            <table
              className="table table-bordered"
              style={{ cellSpacing: "3px", width: "50%", float: "left" }}
            >
              <tbody>
                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Type * : </label>
                  </td>
                  <td className="candidate-align">
                    <FormControl style={{ minWidth: 225 }}>
                      <TextField
                        select
                        name="type"
                        autoFocus
                        variant="outlined"
                        margin="dense"
                        placeholder="Select Type"
                        required
                        size="medium"
                        value={values.type || "SELECT"}
                        InputProps={{
                          className: classes.input,
                        }}
                        disabled={isView}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={
                          touched.type &&
                          errors.type &&
                          values.type !== "SELECT"
                        }
                        helperText={errors.type ? `${errors.type}` : null}
                      >
                        {(values.type === undefined ||
                          values.type === "" ||
                          values.type === null) && (
                          <MenuItem value={"SELECT"}>Select Type</MenuItem>
                        )}
                        <MenuItem value={"supervisor"} key={0}>
                          Supervisor
                        </MenuItem>
                        <MenuItem value={"councillor"} key={1}>
                          Councillor
                        </MenuItem>
                        <MenuItem value={"mentor"} key={1}>
                          Mentor
                        </MenuItem>
                      </TextField>
                    </FormControl>
                  </td>
                </tr>
                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Value * : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      type="text"
                      name="value"
                      className="form__input"
                      placeholder="Lov Value"
                      variant="outlined"
                      margin="dense"
                      size="medium"
                      required
                      value={values.value}
                      InputProps={{
                        className: classes.value,
                      }}
                      disabled={isView}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.value && Boolean(errors.value)}
                      helperText={errors.value ? `${errors.value}` : null}
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Lov Description * : </label>
                  </td>
                  <td className="candidate-align">
                    <FormControl style={{ minWidth: 225 }}>
                      <TextField
                        type="text"
                        name="description"
                        placeholder="Lov Description"
                        className="form__input"
                        variant="outlined"
                        size="medium"
                        margin="dense"
                        fullWidth={true}
                        multiline
                        rows={4}
                        required
                        value={values.description || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.description && errors.description}
                        helperText={
                          errors.description ? `${errors.description}` : null
                        }
                        InputProps={{
                          className: classes.input,
                        }}
                        disabled={isView}
                      />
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
                    <label>Lov Key * : </label>
                  </td>
                  <td className="candidate-align">
                    <TextField
                      type="text"
                      name="key"
                      placeholder="Lov Key"
                      className="form__input"
                      variant="outlined"
                      size="medium"
                      margin="dense"
                      required
                      value={values.key || ""}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.key && errors.key}
                      helperText={errors.key ? `${errors.key}` : null}
                      InputProps={{
                        className: classes.input,
                      }}
                      disabled={isView}
                    />
                  </td>
                </tr>
                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Status : </label>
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
        <DetailedLov isEdit={isEdit} isView={isView} values={values} />
      )}
    </>
  );
};

export default LovForm;
