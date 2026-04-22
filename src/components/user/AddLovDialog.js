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
import { addLov, viewLov } from "../../actions/util";
import { openModal } from "../../actions/util";
import "./../../styles/candidate.css";
import LovForm from "./LovForm";
import { createMuiTheme } from "@material-ui/core/styles";
import { ThemeProvider as MuiThemeProvider } from "@material-ui/core/styles";

const initialLovValue = {
  id: "",
  key: "",
  type: "",
  value: "",
  status: true,
  description: "",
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

const LovValidationSchema = {
  key: Yup.string()
    .max(10, "Not More than 10ch")
    .required("DropDown Key is required"),
  type: Yup.string().required("Dropdown Type is required"),
  value: Yup.string()
    .max(10, "Not More than 10ch")
    .required("Dropdown Type is required"),
  description: Yup.string()
    .max(50, "Not More than 50ch")
    .required("Dropdown Desc is required"),
  // lovStatus: Yup.boolean().required("Status is required"),
};

const AddLovDialog = (props) => {
  const {
    isOpen,
    initialVal,
    createdBy,
    message,
    //from toolbar rest...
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
    // dispatch(updateLovMessage());
  };

  const handleAdd = (values) => {
    console.log("I am going here...", values);
    try {
      if (values.hasOwnProperty("id") && values.id !== "") {
        dispatch(addLov(values));
        let handleProp = {};
        handleProp.isEditing = true;
        handleProp.forComp = "Lov";
        addHandler(values, handleProp);
        handleClose();
      } else {
        console.log("Saving Record here...", values);
        dispatch(addLov(values));
        addHandler(values);
      }
    } catch (e) {
      console.log("error occured while submitting the record in Lov...");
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
          {title}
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
                ? initialLovValue
                : initialVal
            }
            validationSchema={Yup.object(LovValidationSchema)}
            validateOnBlur={false}
            onSubmit={(values) => {
              console.log("values...", values);
              handleAdd(values);
            }}
          >
            {({ values, handleChange, handleBlur, errors, touched }) => (
              <Form>
                <MuiThemeProvider theme={THEME}>
                  <LovForm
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
  };
};

export default connect(mapStateToProps, null)(AddLovDialog);
