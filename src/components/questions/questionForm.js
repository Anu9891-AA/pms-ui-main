import { Button, TextField } from "@material-ui/core";
import FormControl from "@material-ui/core/FormControl";
import InputLabel from "@material-ui/core/InputLabel";
import MenuItem from "@material-ui/core/MenuItem";
import DialogContentText from "@material-ui/core/DialogContentText";
import Select from "@material-ui/core/Select";
import { makeStyles } from "@material-ui/core/styles";
import React, { useRef } from "react";
import DetailedQuestion from "./DetailedQuestion";

const useStyles = makeStyles((theme) => ({
  // form: {
  //   display: "flex",
  //   flexDirection: "column",
  //   margin: "auto",
  //   width: "fit-content",
  // },
  // formControl: {
  //   marginTop: theme.spacing(1),
  //   minWidth: 120,
  // },
  // selectEmpty: {
  //   marginTop: theme.spacing(2),
  // },
  input: {
    // backgroundColor: "#dcebec",
  },
}));

//https://codesandbox.io/s/vxv6Q4z5?file=/index.js yup validation over here...
const QuestionForm = (props) => {
  const {
    values,
    handleChange,
    handleBlur,
    errors,
    touched,
    handleClose,
    isEdit,
    isView,
  } = props;

  const classes = useStyles();

  return (
    <>
      {isView !== true ? (
        <div
          style={{
            alignContent: "center",
            // backgroundColor: "#f6f7f7",
            marginBottom: "30%",
          }}
        >
          {isEdit === false && isView === false && (
            <h3
              style={{
                alignContent: "center",
                color: "#000000c7",
                // paddingTop: "30px",
                // marginLeft: "30%",
                // marginRight: "30%",
                paddingLeft: "355px",
              }}
            >
              Create New Question
            </h3>
          )}
          {isEdit === true && isView === false && (
            <h3
              style={{
                alignContent: "center",
                color: "#000000c7",
                // paddingTop: "30px",
                // marginLeft: "30%",
                // marginRight: "30%",
                paddingLeft: "355px",
              }}
            >
              Edit Question Information
            </h3>
          )}
          <div>
            <table
              className="table table-bordered"
              style={{ cellSpacing: "3px", width: "50%", float: "left" }}
            >
              <tbody>
                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Question Type * : </label>
                  </td>
                  <td>
                    <FormControl style={{ minWidth: "280px" }}>
                      <TextField
                        select
                        name="questionType"
                        required
                        // fullWidth={true}
                        variant="outlined"
                        margin="dense"
                        value={values.questionType || "SELECT"}
                        InputProps={{
                          className: classes.input,
                        }}
                        disabled={isView}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={
                          touched.questionType && errors.questionType
                          // && values.userRole !== "SELECT"
                        }
                        helperText={
                          errors.questionType ? `${errors.questionType}` : null
                        }
                      >
                        {(values.questionType === undefined ||
                          values.questionType === "") && (
                          <MenuItem value={"SELECT"}>
                            Select Question Type
                          </MenuItem>
                        )}
                        <MenuItem value={"text"}>Text</MenuItem>
                      </TextField>
                    </FormControl>
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Answer Type * : </label>
                  </td>
                  <td>
                    <FormControl style={{ minWidth: "280px" }}>
                      <TextField
                        select
                        name="answerSelectionType"
                        required
                        // fullWidth={true}
                        variant="outlined"
                        margin="dense"
                        value={values.answerSelectionType || "SELECT"}
                        InputProps={{
                          className: classes.input,
                        }}
                        disabled={isView}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={
                          touched.answerSelectionType &&
                          errors.answerSelectionType
                          // && values.userRole !== "SELECT"
                        }
                        helperText={
                          errors.answerSelectionType
                            ? `${errors.answerSelectionType}`
                            : null
                        }
                      >
                        {(values.answerSelectionType === undefined ||
                          values.answerSelectionType === "") && (
                          <MenuItem value={"SELECT"}>
                            Select Answer Type
                          </MenuItem>
                        )}
                        <MenuItem value={"single"}>Single</MenuItem>
                        {/* <MenuItem value={"multiple"}>Multiple</MenuItem> */}
                      </TextField>
                    </FormControl>
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Module * : </label>
                  </td>
                  <td>
                    <FormControl style={{ minWidth: "280px" }}>
                      <TextField
                        select
                        name="module"
                        required
                        // fullWidth={true}
                        variant="outlined"
                        margin="dense"
                        value={values.module || "SELECT"}
                        InputProps={{
                          className: classes.input,
                        }}
                        disabled={isView}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={
                          touched.module && errors.module
                          // && values.userRole !== "SELECT"
                        }
                        helperText={errors.module ? `${errors.module}` : null}
                      >
                        {(values.module === undefined ||
                          values.module === "") && (
                          <MenuItem value={"SELECT"}>Select Module</MenuItem>
                        )}
                        <MenuItem value={"J2ee"}>J2ee</MenuItem>
                        {/* <MenuItem value={"Js"}>Js</MenuItem> */}
                        {/* <MenuItem value={"Ejb"}>Ejb</MenuItem> */}
                        {/* <MenuItem value={"Servlet"}>Servlet</MenuItem> */}
                        {/* <MenuItem value={"Jsp"}>Jsp</MenuItem> */}
                        {/* <MenuItem value={"Hibernate"}>Hibernate</MenuItem> */}
                        {/* <MenuItem value={"Sql"}>Sql</MenuItem> */}
                        <MenuItem value={"Mongodb"}>Mongodb</MenuItem>
                        <MenuItem value={"BigData"}>BigData</MenuItem>
                      </TextField>
                    </FormControl>
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Question * : </label>
                  </td>

                  <td className="candidate-align">
                    <FormControl style={{ minWidth: "280px" }}>
                      <TextField
                        variant="outlined"
                        name="question"
                        placeholder="Question"
                        fullWidth
                        size="medium"
                        margin="dense"
                        multiline
                        rows={4}
                        error={touched.question && Boolean(errors.question)}
                        value={values.question}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        helperText={
                          errors.question ? `${errors.question}` : null
                        }
                      />
                    </FormControl>
                  </td>
                </tr>
              </tbody>
            </table>
            <table
              className="table table-bordered"
              style={{ cellSpacing: "3", width: "50%", float: "right" }}
            >
              <tbody>
                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Answers * : </label>
                  </td>

                  <td className="candidate-align">
                    <FormControl style={{ minWidth: "280px" }}>
                      <TextField
                        variant="outlined"
                        name="answers"
                        placeholder="Answers seperated by comma..."
                        fullWidth
                        size="medium"
                        margin="dense"
                        multiline
                        rows={4}
                        error={touched.answers && Boolean(errors.answers)}
                        value={values.answers}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        helperText={errors.answers ? `${errors.answers}` : null}
                      />
                    </FormControl>
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Correct Answer * : </label>
                  </td>
                  <td className="candidate-align">
                    <FormControl style={{ minWidth: "280px" }}>
                      <TextField
                        type="text"
                        name="correctAnswer"
                        placeholder="Position of Correct Answer in Answers"
                        variant="outlined"
                        size="medium"
                        margin="dense"
                        required
                        className="form__input"
                        value={values.correctAnswer || ""}
                        InputProps={{
                          className: classes.input,
                        }}
                        disabled={isView}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.correctAnswer && errors.correctAnswer}
                        helperText={
                          errors.correctAnswer
                            ? `${errors.correctAnswer}`
                            : null
                        }
                      />
                    </FormControl>
                  </td>
                </tr>

                <tr>
                  <td style={{ textAlign: "right" }}>
                    <label>Points * : </label>
                  </td>
                  <td className="candidate-align">
                    <FormControl style={{ minWidth: "280px" }}>
                      <TextField
                        type="text"
                        name="point"
                        placeholder="Credits for this Question"
                        variant="outlined"
                        size="medium"
                        margin="dense"
                        required
                        className="form__input"
                        value={values.point || ""}
                        InputProps={{
                          className: classes.input,
                        }}
                        disabled={isView}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.point && errors.point}
                        helperText={errors.point ? `${errors.point}` : null}
                      />
                    </FormControl>
                  </td>
                </tr>
              </tbody>
            </table>

            <div style={{ marginTop: "18%", float: "right" }}>
              <Button type="submit" variant="outlined" color="primary">
                Submit
              </Button>{" "}
              <Button
                variant="outlined"
                color="primary"
                onClick={() => {
                  handleClose();
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <DetailedQuestion isEdit={isEdit} isView={isView} values={values} />
      )}
    </>
  );
};

export default QuestionForm;
