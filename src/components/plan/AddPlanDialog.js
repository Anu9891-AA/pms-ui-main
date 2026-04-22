import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import IconButton from "@material-ui/core/IconButton";
import Tooltip from "@material-ui/core/Tooltip";
import Alert from "@material-ui/lab/Alert";
import AddIcon from "@material-ui/icons/Add";
import CloseIcon from "@material-ui/icons/Close";
import { Form, Formik } from "formik";
import React from "react";
import { addPlan, selectedPlan, updatePlanMessage } from "../../actions/plan";
import { connect, useDispatch } from "react-redux";
import { availableGoals } from "./../../selectors/dropdown";
import * as Yup from "yup";
import { openModal } from "../../actions/util";
import PlanForm from "./planForm";

const initialValues = {
  id: "",
  name: "",
  goalId: "",
  level: "",
  scope: "",
  shortDescription: "",
  longDescription: "",
  status: true,
  createdDate: "",
  updatedDate: "",
};

const levelRegex = /^\d*[1-9]\d*$/;
const validationSchema = {
  name: Yup.string().required("Plan Name is Required"),
  level: Yup.string()
    .matches(levelRegex, "Level is not valid")
    .required("Level No is Required"),
  shortDescription: Yup.string().required("Short Desc is Required"),
  longDescription: Yup.string().required("Long Desc is Required"),
  goalId: Yup.string().required("Goal is Required"),
  // scope: Yup.string().required("Required"),
  // deadlineDate: Yup.date().required("Required"),
  // mentorName: Yup.string().required("Required"),
  // plnDetailedComments: Yup.string().required("Required"),
  // plnInternDescription: Yup.string().required("Required"),
  // plnStatusFlg: Yup.bool().required("Required"),
};

const AddPlanDialog = ({
  isOpen,
  initialVal,
  role,
  userId,
  message,
  addHandler,
  title,
  isView,
  availableGoals,
}) => {
  const dispatch = useDispatch();
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    dispatch(openModal({ initialVal: {}, isOpen: true }));
  };

  const handleClose = () => {
    dispatch(openModal({ initialVal: {}, isOpen: false }));
    setOpen(false);
  };

  const onCloseAlert = () => {
    dispatch(updatePlanMessage());
  };

  const handleAdd = (values) => {
    console.log("value of plan that are submitted...", values);
    let handleProp = {};
    try {
      if (values.hasOwnProperty("id") && values.id !== "") {
        dispatch(addPlan(values));
        handleProp.isEditing = true;
        handleProp.forComp = "Plan";
        addHandler(values, handleProp);
        // handleClose();
      } else {
        handleProp.forComp = "Plan";
        dispatch(selectedPlan(-1));
        dispatch(addPlan(values));
        addHandler(values, handleProp);
      }
    } catch (e) {
      console.log("error from plan...", e);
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
            borderBottom: "1px solid #5857555e",
            // border-bottom: 1px solid var(--border-color)
          }}
          disableTypography={true}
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
              Object.keys(initialVal).length === 0 ? initialValues : initialVal
            }
            validationSchema={Yup.object(validationSchema)}
            onSubmit={(values) => {
              console.log("values...", values);
              handleAdd(values);
            }}
          >
            {({ values, handleChange, handleBlur, errors, touched }) => (
              <Form>
                <PlanForm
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
                  availableGoals={availableGoals}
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
    message: state.plan.message,
    role: state.login.role,
    userId: state.login.dbId,
    availableGoals: availableGoals(state),
  };
};

export default connect(mapStateToProps, null)(AddPlanDialog);
