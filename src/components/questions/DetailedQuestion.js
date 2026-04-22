import React from "react";
import TextField from "@material-ui/core/TextField";

const DetailedQuestion = ({ isEdit, isView, values }) => {
  return (
    <div
      style={{
        alignContent: "center",
        // backgroundColor: "#f6f7f7",
        marginBottom: "30%",
      }}
    >
      <h3
        style={{
          alignContent: "center",
          color: "#000000c7",
          paddingLeft: "355px",
        }}
      >
        Question from PattonBank
      </h3>
      <div>
        <table
          className="table table-bordered"
          style={{ cellSpacing: "3px", width: "50%", float: "left" }}
        >
          <tbody>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Question Type : </label>
              </td>
              <td>{values.questionType}</td>
            </tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Answer Type : </label>
              </td>
              <td>{values.answerSelectionType}</td>
            </tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Module : </label>
              </td>
              <td>{values.module}</td>
            </tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Question : </label>
              </td>

              <td className="candidate-align">
                <TextField
                  variant="standard"
                  name="question"
                  placeholder="Goal Long Desc"
                  size="medium"
                  margin="dense"
                  fullWidth={true}
                  multiline
                  rows={4}
                  value={values.question}
                  disabled
                />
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
                <label>Correct Answers : </label>
              </td>
              <td className="candidate-align">{values.correctAnswer}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Points : </label>
              </td>
              <td className="candidate-align">{values.point}</td>
            </tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Answers : </label>
              </td>

              <td className="candidate-align">
                <TextField
                  variant="standard"
                  name="answers"
                  placeholder="Goal Long Desc"
                  size="medium"
                  margin="dense"
                  fullWidth={true}
                  multiline
                  rows={4}
                  value={values.answers}
                  disabled
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default DetailedQuestion;
