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

const ActionForm = (props) => {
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
                id="seqNo"
                name="seqNo"
                label="Sequence No"
                size="medium"
                margin="dense"
                required
                error={touched.seqNo && Boolean(errors.seqNo)}
                value={values.seqNo}
                onChange={handleChange}
                onBlur={handleBlur}
                variant="outlined"
              />
            </td>
          </tr>

          <tr>
            <td className="candidate-align">
              <TextField
                id="activityName"
                name="activityName"
                label="Activity Name"
                size="medium"
                margin="dense"
                required
                error={touched.activityName && Boolean(errors.activityName)}
                value={values.activityName}
                onChange={handleChange}
                onBlur={handleBlur}
                variant="outlined"
              />
            </td>

            <td className="candidate-align">
              <TextField
                variant="outlined"
                id="prgmNo"
                name="prgmNo"
                label="Program No"
                size="medium"
                margin="dense"
                error={touched.prgmNo && Boolean(errors.prgmNo)}
                value={values.prgmNo}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </td>
          </tr>

          <tr>
            <td className="candidate-align">
              <TextField
                variant="outlined"
                id="activityType"
                name="activityType"
                label="Activity Type"
                size="medium"
                margin="dense"
                error={touched.activityType && Boolean(errors.activityType)}
                value={values.activityType}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </td>

            <td className="candidate-align">
              <TextField
                type="date"
                variant="outlined"
                name="actCreationDate"
                label="Activity Creation Date"
                size="medium"
                margin="dense"
                error={
                  touched.actCreationDate && Boolean(errors.actCreationDate)
                }
                value={values.actCreationDate}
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
                id="actShrtComments"
                name="actShrtComments"
                label="Activity Short Comments"
                size="medium"
                margin="dense"
                error={
                  touched.actShrtComments && Boolean(errors.actShrtComments)
                }
                value={values.actShrtComments}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </td>

            <td className="candidate-align">
              <TextField
                variant="outlined"
                id="actDetailedComments"
                name="actDetailedComments"
                label="Activity Detailed Comments"
                size="medium"
                margin="dense"
                error={
                  touched.actDetailedComments &&
                  Boolean(errors.actDetailedComments)
                }
                value={values.actDetailedComments}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </td>
          </tr>

          <tr>
            <td className="candidate-align">
              <TextField
                variant="outlined"
                id="actLongDescription"
                name="actLongDescription"
                label="Activity Long Description"
                size="medium"
                margin="dense"
                error={
                  touched.actLongDescription &&
                  Boolean(errors.actLongDescription)
                }
                value={values.actLongDescription}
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
                    id="actStatusFlg"
                    name="actStatusFlg"
                    size="medium"
                    margin="dense"
                    error={touched.actStatusFlg && Boolean(errors.actStatusFlg)}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  ></Switch>
                }
                label="Activity Status Flag"
              />
            </td>
          </tr>
        </tbody>
      </table>
    </DialogContent>
  );
};

export default ActionForm;
