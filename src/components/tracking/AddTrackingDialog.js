import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogContentText from "@material-ui/core/DialogContentText";
import DialogTitle from "@material-ui/core/DialogTitle";
import IconButton from "@material-ui/core/IconButton";
import Tooltip from "@material-ui/core/Tooltip";
import AddIcon from "@material-ui/icons/Add";
import { Form, Formik } from "formik";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import { openModal } from "../../actions/util";
import TrackingForm from "./trackingForm";

const initialValues = {
  internName: "",
  prgmName: "",
  careerGoal: "",
  deadlineDate: "",
  mentorName: "",
  techSupervisor: "",
  plnDetailedComments: "",
  plnInternDescription: "",
  plnStatusFlg: false,
};

const AddTrackingDialog = (props) => {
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
    if (values.hasOwnProperty("planid")) {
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
    internName: Yup.string().required("Required"),
    prgmName: Yup.string().required("Required"),
    careerGoal: Yup.string().required("Required"),
    deadlineDate: Yup.date().required("Required"),
    mentorName: Yup.string().required("Required"),
    techSupervisor: Yup.string().required("Required"),
    plnDetailedComments: Yup.string().required("Required"),
    plnInternDescription: Yup.string().required("Required"),
    // plnStatusFlg: Yup.bool().required("Required"),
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
                <TrackingForm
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

export default AddTrackingDialog;
