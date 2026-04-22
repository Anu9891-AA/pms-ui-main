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
import { addMentor } from "../../actions/mentor";
import { openModal } from "../../actions/util";
import { updateInternMentor } from "../../actions/manageIntern";
import { availableInterns, availableMentors } from "./../../selectors/dropdown";
import MentorForm from "./mentorForm";

const initialValues = {
  meeting_id: "",
  internId: "",
  mentor: "",
  description: "",
  date: "",
  totalHours: "",
  totalDuration: "",
  createdBy: "",
  updatedBy: "",
  createdDate: "",
  updatedDate: "",
};

const validationSchema = {
  mentor: Yup.string().required("Mentor is Required"),
  internId: Yup.string().required("Intern is Required"),
  description: Yup.string().required("Comments is Required"),
  date: Yup.date().required("Meeting Date is Required"),
  // shortDesc: Yup.string().required("Required"),
  // lngDesc: Yup.string().required("Required"),
  // mentorMinStatusFlg: Yup.bool().required("Required"),
};

const AddMentorDialog = ({
  isOpen,
  initialVal,
  availableInterns,
  availableMentors,
  role,
  user,
  userId,
  message,
  addHandler,
  title,
  isView,
  internFilter,
  internDrpFilter,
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
    let handleProp = {};
    handleProp.isEditing = true;
    handleProp.forComp = "--";
    handleProp.internId = internDrpFilter;
    try {
      if (values.hasOwnProperty("id") && values.id !== "") {
        values.updatedBy = user;
        if (title === "Intern-Mentor") {
          dispatch(updateInternMentor(values));
        } else {
          dispatch(addMentor(values));
        }
        addHandler(values, handleProp);
        handleClose();
      } else {
        values.createdBy = user;
        dispatch(addMentor(values));
        addHandler(values, handleProp);
      }
    } catch (e) {
      console.log("error from client...", e);
    }
  };

  return (
    <div>
      {/* {title !== "Intern-Mentor" && internFilter === "SELECT" && (
        <Tooltip title="Add">
          <IconButton aria-label="add" onClick={handleClickOpen}>
            <AddIcon />
          </IconButton>
        </Tooltip>
      )} */}
      {title !== "Intern-Mentor" && (
        <Tooltip title="Add">
          <IconButton aria-label="add" onClick={handleClickOpen}>
            <AddIcon />
          </IconButton>
        </Tooltip>
      )}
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
          disableTypography="true"
        >
          {title +
            "ing" +
            `${
              initialVal.internEmail !== undefined
                ? ` - ${initialVal.internEmail}`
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
                <MentorForm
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
                  availableInterns={availableInterns}
                  availableMentors={availableMentors}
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
    availableInterns: availableInterns(state),
    availableMentors: availableMentors(state.util.lovs),
  };
};

export default connect(mapStateToProps, null)(AddMentorDialog);
