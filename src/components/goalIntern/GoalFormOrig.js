import React from "react";
import { Button, FormControlLabel } from "@material-ui/core";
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

const GoalForm = (props) => {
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
              <TextField
                id="prgmName"
                name="prgmName"
                label="Program Name"
                size="medium"
                margin="dense"
                required
                error={touched.prgmName && Boolean(errors.prgmName)}
                variant="outlined"
                value={values.prgmName}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </td>

            <td className="candidate-align ">
              <TextField
                id="prgmLevel"
                name="prgmLevel"
                label="Program Level"
                size="medium"
                margin="dense"
                required
                error={touched.prgmLevel && Boolean(errors.prgmLevel)}
                value={values.prgmLevel}
                onChange={handleChange}
                onBlur={handleBlur}
                variant="outlined"
              />
            </td>
          </tr>

          <tr>
            <td className="candidate-align">
              <TextField
                variant="outlined"
                id="mobileNumber"
                name="prgmShrtDesc"
                label="Program Short Description"
                size="medium"
                margin="dense"
                error={touched.prgmShrtDesc && Boolean(errors.prgmShrtDesc)}
                value={values.prgmShrtDesc}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </td>

            <td className="candidate-align">
              <TextField
                variant="outlined"
                id="prgmScope"
                name="prgmScope"
                label="Program Scope"
                size="medium"
                margin="dense"
                error={touched.prgmScope && Boolean(errors.prgmScope)}
                value={values.prgmScope}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </td>
          </tr>

          <tr>
            <td className="candidate-align">
              <TextField
                variant="outlined"
                id="prgmLngDesc"
                name="prgmLngDesc"
                label="Program Long Desc"
                size="medium"
                margin="dense"
                error={touched.prgmLngDesc && Boolean(errors.prgmLngDesc)}
                value={values.prgmLngDesc}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </td>

            <td className="candidate-align">
              <TextField
                type="date"
                variant="outlined"
                name="prgmCreationDate"
                label="Program Creation Date"
                size="medium"
                margin="dense"
                error={
                  touched.prgmCreationDate && Boolean(errors.prgmCreationDate)
                }
                value={values.prgmCreationDate}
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
                id="prgmDetailedComments"
                name="prgmDetailedComments"
                label="Program Detailed Comments"
                size="medium"
                margin="dense"
                error={
                  touched.prgmDetailedComments &&
                  Boolean(errors.prgmDetailedComments)
                }
                value={values.prgmDetailedComments}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </td>

            <td className="candidate-align">
              <FormControlLabel
                control={
                  <Switch
                    checked={values.prgmStatusFlg}
                    variant="outlined"
                    id="prgmStatusFlg"
                    name="prgmStatusFlg"
                    size="medium"
                    margin="dense"
                    error={
                      touched.prgmStatusFlg && Boolean(errors.prgmStatusFlg)
                    }
                    onChange={handleChange}
                    onBlur={handleBlur}
                  ></Switch>
                }
                label="Program Status Flag"
              />
            </td>
          </tr>
        </tbody>
      </table>
    </DialogContent>
  );
};

export default GoalForm;
