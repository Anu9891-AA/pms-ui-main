import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import IconButton from "@material-ui/core/IconButton";
import Tooltip from "@material-ui/core/Tooltip";
import AddIcon from "@material-ui/icons/Add";
import Alert from "@material-ui/lab/Alert";
import CloseIcon from "@material-ui/icons/Close";
import { addingAction, updateActionMessage } from "./../../actions/goalAction";
import { Form, Formik } from "formik";
import React, { useState } from "react";
import { connect, useDispatch } from "react-redux";
import * as Yup from "yup";
import { openModal } from "../../actions/util";
import GoalActionForm from "./GoalActionForm";
import { availablePlans } from "../../selectors/dropdown";
import { max } from "lodash";

const initialGoalActionValues = {
  id: "",
  name: "",
  type: "",
  seqNo: "",
  status: true,
  planId: "",
  shortDescription: "",
  longDescription: "",
  minimumDuration: "",
  maximumDuration: "",
  createdDate: "",
  updatedDate: "",
};

const seqRegex = /^\d*[1-9]\d*$/;
const validationSchema = {
  name: Yup.string().required("Action Name is Required"),
  shortDescription: Yup.string().required("Short Desc is Required"),
  longDescription: Yup.string().required("Long Desc is Required"),
  minimumDuration: Yup.number().nullable(),
  maximumDuration: Yup.number().nullable(),
  planId: Yup.string().required("Plan is Required"),
  seqNo: Yup.string()
    .matches(seqRegex, "Sequence No is not Valid")
    .required("Sequence No is Required"),
};

const AddGoalActionDialog = (props) => {
  const {
    isOpen,
    initialVal,
    role,
    userId,
    message,
    addHandler,
    title,
    isView,
    availablePlans,
  } = props;

  const dispatch = useDispatch();
  const [goalAction, setGoalAction] = useState(initialGoalActionValues);
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    dispatch(openModal({ initialVal: {}, isOpen: true }));
  };

  const handleClose = () => {
    dispatch(openModal({ initialVal: {}, isOpen: false }));
    setOpen(false);
  };

  const onCloseAlert = () => {
    dispatch(updateActionMessage());
  };

  const handleAdd = (values) => {
    console.log("value of intern that are submitted...", values);
    let handleProp = {};
    try {
      if (values.hasOwnProperty("id") && values.id !== "") {
        dispatch(addingAction.addAction(values));
        handleProp.isEditing = true;
        handleProp.forComp = "Action";
        addHandler(values, handleProp);
        handleClose();
      } else {
        handleProp.forComp = "Action";
        dispatch(addingAction.addAction(values));
        addHandler(values, handleProp);
      }
    } catch (e) {
      console.log("error from Action...", e);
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
            textAlign: "left",
            backgroundColor: "black",
            color: "white",
            fontSize: "16px",
            paddingTop: "20px",
            fontWeight: "bolder",
            borderBottom: "2px solid #5857555e",
            // border-bottom: 1px solid var(--border-color)
          }}
          disableTypography="true"
        >
          {title +
            `${initialVal.name !== undefined ? ` - ${initialVal.name}` : ""}`}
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
          {message !== undefined && Object.keys(message).length > 0 && (
            <Alert onClose={onCloseAlert} severity="info" varient="outlined">
              Message:
              {message !== null ? `${message}` : "Please validate your inputs"}
            </Alert>
          )}
          {/****Formik for handling the form******/}
          <Formik
            initialValues={
              Object.keys(initialVal).length === 0
                ? initialGoalActionValues
                : initialVal
            }
            validationSchema={Yup.object(validationSchema)}
            onSubmit={(values) => {
              console.log("values...", values);
              handleAdd(values);
            }}
          >
            {({ values, handleChange, handleBlur, errors, touched }) => (
              <Form>
                <GoalActionForm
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
                  availablePlans={availablePlans}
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
    message: state.action.message,
    role: state.login.role,
    userId: state.login.dbId,
    availablePlans: availablePlans(state),
  };
};

export default connect(mapStateToProps, null)(AddGoalActionDialog);
