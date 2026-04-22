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

const TrackingForm = (props) => {
  const {
    values,
    handleChange,
    handleBlur,
    errors,
    touched,
    handleOpen,
    isEdit,
    handleClose,
    handleAdd,
  } = props;
  const classes = useStyles();
  return (
    <DialogContent>
      {/* {!isEdit && <Button type="submit" variant="outlined" color="secondary" style={{ "float": "left" }}>Create Candidate</Button>}
            {isEdit && <Button type="submit" variant="outlined" color="secondary" style={{ "float": "left" }}>Edit Candidate</Button>}
            <Button onClick={() => { handleOpen() }} variant="outlined" color="secondary" style={{ "float": "right" }} >Close</Button> */}
      <Button type="submit" variant="outlined" color="secondary">
        Add
      </Button>{" "}
      <Button
        variant="outlined"
        color="secondary"
        onClick={() => {
          handleClose();
        }}
      >
        Cancel
      </Button>
      <table
        className="table table-bordered"
        style={{ cellSpacing: "5", width: "100%" }}
      >
        <tbody>
          <tr>
            <td className="candidate-align">
              <InputLabel>Intern Name</InputLabel>
              <Select
                name="internName"
                autoFocus
                variant="outlined"
                margin="dense"
                value={values.internName}
                onChange={handleChange}
                onBlur={handleBlur}
              >
                <MenuItem value={"SELECT"}>Select Country</MenuItem>
                <MenuItem value={"IND"}>India</MenuItem>
                <MenuItem value={"US"}>United States</MenuItem>
              </Select>
            </td>

            <td className="candidate-align ">
              <InputLabel>Program Name</InputLabel>
              <Select
                name="prgmName"
                autoFocus
                variant="outlined"
                margin="dense"
                value={values.prgmName}
                onChange={handleChange}
                onBlur={handleBlur}
              >
                <MenuItem value={"SELECT"}>Select Country</MenuItem>
                <MenuItem value={"IND"}>India</MenuItem>
                <MenuItem value={"US"}>United States</MenuItem>
              </Select>
            </td>
          </tr>

          <tr>
            <td className="candidate-align">
              <TextField
                id="careerGoal"
                name="careerGoal"
                label="Career Goal"
                size="medium"
                margin="dense"
                required
                error={touched.careerGoal && Boolean(errors.careerGoal)}
                value={values.careerGoal}
                onChange={handleChange}
                onBlur={handleBlur}
                variant="outlined"
              />
            </td>

            <td className="candidate-align">
              <TextField
                type="date"
                variant="outlined"
                name="deadlineDate"
                label="Activity Creation Date"
                size="medium"
                margin="dense"
                error={touched.deadlineDate && Boolean(errors.deadlineDate)}
                value={values.deadlineDate}
                onChange={handleChange}
                onBlur={handleBlur}
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </td>
          </tr>

          <tr>
            <td className="candidate-align">
              <TextField
                variant="outlined"
                id="mentorName"
                name="mentorName"
                label="Mentor Name"
                size="medium"
                margin="dense"
                error={touched.mentorName && Boolean(errors.mentorName)}
                value={values.mentorName}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </td>

            <td>
              <TextField
                variant="outlined"
                id="techSupervisor"
                name="techSupervisor"
                label="Tech Supervisor"
                size="medium"
                margin="dense"
                error={touched.techSupervisor && Boolean(errors.techSupervisor)}
                value={values.techSupervisor}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </td>
          </tr>

          <tr>
            <td className="candidate-align">
              <TextField
                variant="outlined"
                id="plnDetailedComments"
                name="plnDetailedComments"
                label="Plan Detailed Comments"
                size="medium"
                margin="dense"
                error={
                  touched.plnDetailedComments &&
                  Boolean(errors.plnDetailedComments)
                }
                value={values.plnDetailedComments}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </td>
            <td className="candidate-align">
              <TextField
                variant="outlined"
                id="plnInternDescription"
                name="plnInternDescription"
                label="Plan Intern Description"
                size="medium"
                margin="dense"
                error={
                  touched.plnInternDescription &&
                  Boolean(errors.plnInternDescription)
                }
                value={values.plnInternDescription}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </td>
          </tr>

          <tr>
            <td className="candidate-align">
              <FormControlLabel
                control={
                  <Switch
                    checked={values.plnStatusFlg}
                    variant="outlined"
                    id="plnStatusFlg"
                    name="plnStatusFlg"
                    size="medium"
                    margin="dense"
                    error={touched.plnStatusFlg && Boolean(errors.plnStatusFlg)}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  ></Switch>
                }
                label="Plan Status Flag"
              />
            </td>
          </tr>
        </tbody>
      </table>
    </DialogContent>
  );
};

export default TrackingForm;
