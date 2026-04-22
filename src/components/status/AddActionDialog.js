import React, { useState } from "react";

import AddIcon from "@material-ui/icons/Add";
import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogContentText from "@material-ui/core/DialogContentText";
import DialogTitle from "@material-ui/core/DialogTitle";
import IconButton from "@material-ui/core/IconButton";
import PropTypes from "prop-types";
import Switch from "@material-ui/core/Switch";
import TextField from "@material-ui/core/TextField";
import Tooltip from "@material-ui/core/Tooltip";
import ActionForm from "./ActionForm";
import { useDispatch, useSelector } from "react-redux";
import { addingIntern } from "../../actions/intern";
import { openModal } from "./../../actions/util";
import { Formik, Form } from "formik";
import * as Yup from "yup";

const initialValues = {
  prgmName: "",
  activityName: "",
  seqNo: "",
  prgmNo: "",
  activityType: "",
  actCreationDate: "",
  actShrtComments: "",
  actDetailedComments: "",
  actLongDescription: "",
  actStatusFlg: true,
};

const AddInternDialog = (props) => {
  const dispatch = useDispatch();
  const isOpen = useSelector((state) => state.util.isOpen);
  const initialVal = useSelector((state) => state.util.initialVal);
  const [intern, setIntern] = useState(initialValues);
  const { addHandler, title } = props;
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    dispatch(openModal({ initialVal: {}, isOpen: false }));
    setOpen(false);
  };

  const handleAdd = (values) => {
    console.log("value of intern that are submitted...", values);
    if (values.hasOwnProperty("actionid")) {
      //call the update api...
      handleClose();
    } else {
      // dispatch(addingIntern.addIntern(values));
      // addHandler(values);
      handleClose();
    }
  };

  {
    /***Validation Schema for Intern */
  }
  const validationSchema = {
    prgmName: Yup.string().required("Required"),
    activityName: Yup.string().required("Required"),
    // seqNo: Yup.number().required("Required"),
    prgmNo: Yup.number().required("Required"),
    activityType: Yup.string().required("Required"),
    actCreationDate: Yup.date().required("Required"),
    actShrtComments: Yup.string().required("Required"),
    // actDetailedComments: Yup.string().required("Required"),
    // actLongDescription: Yup.string().required("Required"),
    actStatusFlg: Yup.bool().required("Required"),
  };

  return (
    <div>
      <Tooltip title="Add">
        <IconButton aria-label="add" onClick={handleClickOpen}>
          <AddIcon />
        </IconButton>
      </Tooltip>
      <Dialog
        open={open || isOpen}
        onClose={handleClose}
        aria-labelledby="form-dialog-title"
      >
        <DialogTitle id="form-dialog-title">Define Your {title}s</DialogTitle>
        <DialogContent>
          <DialogContentText>Add/Edit {title}</DialogContentText>

          {/****Formik for handling the form******/}
          <Formik
            initialValues={
              initialVal === undefined ? initialValues : initialVal
            }
            validationSchema={Yup.object(validationSchema)}
            onSubmit={(values) => {
              console.log("values...", values);
              handleAdd(values);
            }}
          >
            {({ values, handleChange, handleBlur, errors, touched }) => (
              <Form>
                <ActionForm
                  values={values}
                  handleChange={handleChange}
                  handleBlur={handleBlur}
                  errors={errors}
                  touched={touched}
                  handleClose={handleClose}
                />
                {/* <pre> {JSON.stringify(values, null, 2)}</pre> */}
              </Form>
            )}
          </Formik>
        </DialogContent>
        <DialogActions></DialogActions>
      </Dialog>
    </div>
  );
};

// AddInternDialog.propTypes = {
//   addInternHandler: PropTypes.func.isRequired,
// }

export default AddInternDialog;
