import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import IconButton from "@material-ui/core/IconButton";
import Tooltip from "@material-ui/core/Tooltip";
import AddIcon from "@material-ui/icons/Add";
import CloseIcon from "@material-ui/icons/Close";
import { Form, Formik } from "formik";
import React from "react";
import { connect, useDispatch } from "react-redux";
import * as Yup from "yup";
import { openModal } from "../../actions/util";
import { addInternPlan } from "../../actions/planIntern";
import InternPlanForm from "./InternPlanForm";
import { availableGoals } from "../../selectors/dropdown";

const initialValues = {
  id: "",
  internId: "",
  planId: "",
  goalId: "",
  name: "",
  level: "",
  scope: "",
  description: "",
  status: false,
  createdBy: "",
  updatedBy: "",
  createdDate: "",
  updatedDate: "",
};
const validationSchema = {
  // plnStatusFlg: Yup.bool().required("Required"),
};

const AddInternPlanDialog = ({
  isOpen,
  initialVal,
  role,
  userId,
  user,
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

  const handleAdd = (values) => {
    console.log("value of plan Intern that are submitted...", values);
    try {
      if (values.hasOwnProperty("internPlan") && values.internPlan !== "") {
        values.updatedBy = user;
        console.log("i am editint the record in internplan...");
        dispatch(addInternPlan(values));
        let handleProp = {};
        handleProp.isEditing = true;
        handleProp.forComp = "InternPlan";
        addHandler(values, handleProp);
        handleClose();
      } else {
        console.log("i am adding new record...");
        dispatch(addInternPlan(values));
        addHandler(values);
      }
    } catch (e) {
      console.log("error from client...", e);
    }
  };

  return (
    <div>
      {/* <Tooltip title="Add">
        <IconButton aria-label="add" onClick={handleClickOpen}>
          <AddIcon />
        </IconButton>
      </Tooltip> */}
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
                <InternPlanForm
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
    // message: state.client.message,
    role: state.login.role,
    userId: state.login.dbId,
    user: state.login.user_id,
    availableGoals: availableGoals(state),
  };
};

export default connect(mapStateToProps, null)(AddInternPlanDialog);
