import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import IconButton from "@material-ui/core/IconButton";
import Tooltip from "@material-ui/core/Tooltip";
import AddIcon from "@material-ui/icons/Add";
import CloseIcon from "@material-ui/icons/Close";
import Alert from "@material-ui/lab/Alert";
import { Form, Formik } from "formik";
import React, { useState } from "react";
import { useDispatch, connect } from "react-redux";
import * as Yup from "yup";
import { addQuestion, updateQuestionMessage } from "../../actions/question";
import { openModal } from "../../actions/util";
import "./../../styles/candidate.css";
import QuestionForm from "./questionForm";
import { createMuiTheme } from "@material-ui/core/styles";
import { ThemeProvider as MuiThemeProvider } from "@material-ui/core/styles";

const initialUserValue = {
  id: "",
  questionType: "",
  answerSelectionType: "",
  question: "",
  answers: "",
  correctAnswer: "",
  point: "",
  module: "",
};

const THEME = createMuiTheme({
  palette: {
    primary: {
      light: "#757ce8",
      main: "#3f50b5",
      dark: "#002884",
      contrastText: "#fff",
    },
    secondary: {
      // light: "rgba(225, 110, 28, 0.91)",
      main: "rgba(0, 38, 88, 0.91)",
      // dark: "rgba(225, 110, 28, 0.91)",
      contrastText: "#fff",
    },
  },
});

const pointRegex = /^\d*[1-9]\d*$/;

const questionValidationSchema = {
  questionType: Yup.string().required("Question Type is required"),
  answerSelectionType: Yup.string().required("Answer Type is required"),
  question: Yup.string()
    .max(500, "Question not more than 500 ch")
    .required("Question is required"),
  answers: Yup.string()
    .required("Answers is required")
    .max(500, "Answers not more than 500 ch"),
  correctAnswer: Yup.string()
    .required("Correct Answer is required")
    .max(1, "Answers not more than 1 ch"),
  point: Yup.string()
    .required("Points is required")
    .matches(pointRegex, "Points is not valid"),
  module: Yup.string().required("Module is required"),
};

const AddQuestionDialog = (props) => {
  const {
    isOpen,
    initialVal,
    createdBy,
    message,
    addHandler,
    internData,
    title,
    isView,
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

  const onCloseAlert = () => {
    dispatch(updateQuestionMessage());
  };

  const handleAdd = (value) => {
    try {
      console.log("value that are submitted...", value);
      value.answers =
        Array.isArray(value.answers) === false
          ? value.answers.split(",")
          : value.answers;
      if (value.hasOwnProperty("id") && value["id"] !== "") {
        //only during edition
        dispatch(addQuestion(value));
        let handleProp = {};
        handleProp.isEditing = true;
        handleProp.forComp = "QBank";
        addHandler(value, handleProp);
      } else {
        delete value["id"];
        if (value["id"] === undefined) {
          dispatch(addQuestion(value));
          let handleProp = {};
          handleProp.forComp = "QBank";
          addHandler(value, handleProp);
        }
      }
    } catch (e) {
      console.log(
        "error occured while submitting the record in Question...",
        e
      );
    }
  };

  return (
    <div>
      <Tooltip title="Add">
        <IconButton size="medium" aria-label="add" onClick={handleClickOpen}>
          <AddIcon />
        </IconButton>
      </Tooltip>
      <Dialog
        open={isOpen}
        onClose={handleClose}
        fullWidth={true}
        maxWidth={"md"}
        aria-labelledby="form-dialog-title"
        disableEscapeKeyDown={true}
        disableBackdropClick={true}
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
            `${
              initialVal.userFirstName !== undefined
                ? ` - ${initialVal.userFirstName}`
                : ""
            }`}
          {isOpen ? (
            <IconButton
              aria-label="close"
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
          <Formik
            initialValues={
              Object.keys(initialVal).length === 0
                ? initialUserValue
                : initialVal
            }
            validationSchema={Yup.object(questionValidationSchema)}
            validateOnBlur={false}
            onSubmit={(values) => {
              console.log("values...", values);
              handleAdd(values);
            }}
          >
            {({ values, handleChange, handleBlur, errors, touched }) => (
              <Form>
                <MuiThemeProvider theme={THEME}>
                  <QuestionForm
                    values={values}
                    handleChange={handleChange}
                    handleBlur={handleBlur}
                    errors={errors}
                    touched={touched}
                    handleClose={handleClose}
                    isEdit={Object.keys(initialVal).length === 0 ? false : true}
                    isView={isView}
                  />

                  {/* <pre> {JSON.stringify(values, null, 2)}</pre> */}
                  {/* <pre> {JSON.stringify(errors, null, 2)}</pre> */}
                </MuiThemeProvider>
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
    createdBy: state.login.user_id,
    message: state.user.message,
    // status :
  };
};

export default connect(mapStateToProps, null)(AddQuestionDialog);
