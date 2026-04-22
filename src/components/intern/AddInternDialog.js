import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import IconButton from "@material-ui/core/IconButton";
import Tooltip from "@material-ui/core/Tooltip";
import AddIcon from "@material-ui/icons/Add";
import CloseIcon from "@material-ui/icons/Close";
import { Form, Formik } from "formik";
import React, { useState } from "react";
import { connect, useDispatch } from "react-redux";
import * as Yup from "yup";
import { addingIntern } from "./../../actions/intern";
import { openModal } from "./../../actions/util";
import InternForm from "./InternForm";
import {
  technicalSupervisor,
  availableGoals,
  availableMentors,
  availableCouncillors,
} from "./../../selectors/dropdown";
import moment from "moment";

const initialInternValues = {
  id: "",
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  startDate: "",
  endDate: "",
  address: "",
  city: "",
  state: "",
  country: "",
  zipcode: "",
  skypeId: "",
  goalId: "",
  status: true,
  createdDate: "",
  updatedDate: "",
};

{
  /***Validation Schema for Intern */
}

const phoneRegExp = /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;
const internValidationSchema = {
  firstName: Yup.string().required("First Name is Required"),
  lastName: Yup.string().required("Last Name is Required"),
  email: Yup.string().required("Email is Required"),
  goalId: Yup.number().required("Goal is Required"),
  startDate: Yup.string().required("Start Date is Required"),
  endDate: Yup.string().required("End Date is Required"),
  phone: Yup.string()
    .matches(phoneRegExp, "Phone number is not valid")
    .max(14, "Phone number is not valid")
    .required("Phone is required"),
  // status: Yup.boolean().required("Status is Required"),
  // address: Yup.string().required("Required"),
  // state: Yup.string().required("Required"),
  // city: Yup.string().required("Required"),
  // country: Yup.string().required("Required"),
  // zipcode: Yup.number().required("Required"),
  // mentorName: Yup.string().required("Required"),
  // techSupervisor: Yup.string().required("Required")
};

const AddInternDialog = (props) => {
  const {
    isOpen,
    initialVal,
    role,
    userId,
    user,
    message,
    addHandler,
    title,
    isView,
    supervisorList,
    availableGoals,
    availableMentors,
    availableCouncillors,
  } = props;

  const dispatch = useDispatch();
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    dispatch(openModal({ initialVal: {}, isOpen: true }));
  };

  const handleClose = () => {
    setOpen(false);
    dispatch(openModal({ initialVal: {}, isOpen: false }));
  };

  const handleAdd = (values) => {
    console.log("value of intern that are submitted...", values);
    try {
      if (values.hasOwnProperty("id") && values.id !== "") {
        values.updatedBy = user;
        let handleProp = {};
        handleProp.isEditing = true;
        handleProp.forComp = "true";
        dispatch(addingIntern.addIntern(values));
        addHandler(values, handleProp);
        handleClose();
      } else {
        values.createdBy = user;
        dispatch(addingIntern.addIntern(values));
        addHandler(values);
        handleClose();
      }
    } catch (e) {
      console.log("error from intern onboarding...", e);
    }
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
        fullWidth={true}
        maxWidth={"md"}
        disableEscapeKeyDown={true}
        disableBackdropClick={true}
        aria-labelledby="form-dialog-title"
        style={{ height: "96%", marginTop: "3%", marginBottom: "-5%" }}
      >
        <DialogTitle
          id="form-dialog-title"
          style={{
            // textAlign: "left",
            backgroundColor: "black",
            color: "white",
            // fontSize: "16px",
            // paddingTop: "10px",
            fontWeight: "bolder",
            borderBottom: "1px solid #5857555e",
            // border-bottom: 1px solid var(--border-color)
          }}
          disableTypography="true"
        >
          {title +
            `${
              initialVal.firstName !== undefined
                ? ` - ${initialVal.firstName}`
                : ""
            }`}
          {isOpen ? (
            <IconButton
              aria-label="close"
              // className={classes.closeButton}
              onClick={handleClose}
              style={{
                float: "right",
                color: "white",
                fontWeight: "bolder",
              }}
              size="small"
            >
              <CloseIcon />
            </IconButton>
          ) : null}
        </DialogTitle>
        <DialogContent>
          {/****Formik for handling the form******/}
          <Formik
            initialValues={
              Object.keys(initialVal).length == 0
                ? initialInternValues
                : initialVal
            }
            validationSchema={Yup.object(internValidationSchema)}
            onSubmit={(values) => {
              // console.log("values...", values);
              handleAdd(values);
            }}
          >
            {({ values, handleChange, handleBlur, errors, touched }) => (
              <Form>
                <InternForm
                  values={values}
                  handleChange={handleChange}
                  handleBlur={handleBlur}
                  errors={errors}
                  touched={touched}
                  handleClose={handleClose}
                  isEdit={Object.keys(initialVal).length <= 1 ? false : true}
                  role={role}
                  userId={userId}
                  isView={isView}
                  supervisorList={supervisorList}
                  availableGoals={availableGoals}
                  availableMentors={availableMentors}
                  availableCouncillors={availableCouncillors}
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

const mapStateToProps = (state) => {
  return {
    isOpen: state.util.isOpen,
    isView: state.util.isView,
    initialVal: state.util.initialVal,
    // message: state.client.message,
    role: state.login.role,
    userId: state.login.dbId,
    user: state.login.user_id,
    supervisorList: technicalSupervisor(state.util.lovs),
    availableGoals: availableGoals(state),
    availableMentors: availableMentors(state.util.lovs),
    availableCouncillors: availableCouncillors(state.util.lovs),
  };
};

export default connect(mapStateToProps, null)(AddInternDialog);
