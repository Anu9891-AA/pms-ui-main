import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import IconButton from "@material-ui/core/IconButton";
import Tooltip from "@material-ui/core/Tooltip";
import AddIcon from "@material-ui/icons/Add";
import CloseIcon from "@material-ui/icons/Close";
import { Form, Formik } from "formik";
import { addGoal } from "../../actions/goal";
import React from "react";
import { connect, useDispatch } from "react-redux";
import * as Yup from "yup";
import { openModal } from "./../../actions/util";
import GoalForm from "./GoalForm";

const initialGoalValues = {
  id: "",
  goalName: "",
  shortDescription: "",
  longDescription: "",
  minDuration: "",
  maxDuration: "",
  goalStatus: true,
  createdDate: "",
  updatedDate: "",
};

const ValidationSchema = {
  goalName: Yup.string().required("Goal Name is Required"),
  shortDescription: Yup.string().required("Short Desc is Required"),
  longDescription: Yup.string().required("Long Desc is Required"),
  // goal_status_flag: Yup.bool().required("Required"),
};

const AddGoalDialog = ({
  isOpen,
  initialVal,
  role,
  userId,
  message,
  addHandler,
  title,
  isView,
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

  const handleAdd = (values) => {
    console.log("value of Goal that are submitted...", values);
    try {
      if (values.hasOwnProperty("id") && values.id !== "") {
        dispatch(addGoal(values));
        let handleProp = {};
        handleProp.isEditing = true;
        handleProp.forComp = "true";
        addHandler(values, handleProp);
      } else {
        dispatch(addGoal(values));
        addHandler(values);
      }
    } catch (e) {
      console.log("error from client...", e);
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
            `${
              initialVal.goalName !== undefined
                ? ` - ${initialVal.goalName}`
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
              Object.keys(initialVal).length === 0
                ? initialGoalValues
                : initialVal
            }
            validationSchema={Yup.object(ValidationSchema)}
            onSubmit={(values) => {
              // console.log("values...", values);
              handleAdd(values);
            }}
          >
            {({ values, handleChange, handleBlur, errors, touched }) => (
              <Form>
                <GoalForm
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
  };
};

export default connect(mapStateToProps, null)(AddGoalDialog);
