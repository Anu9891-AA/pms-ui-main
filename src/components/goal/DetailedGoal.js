import React from "react";
import TextField from "@material-ui/core/TextField";
import { withStyles } from "@material-ui/core/styles";

const DetailedGoal = ({ isEdit, isView, values }) => {
  return (
    <div
      style={{
        alignContent: "center",
        // backgroundColor: "#f6f7f7",
        marginBottom: "30%",
      }}
    >
      {/* <pre> {JSON.stringify(values, null, 2)}</pre> */}
      {isView === true && (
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
          View Goal Information
        </h3>
      )}
      <div>
        <table
          className="table table-bordered"
          style={{ cellSpacing: "3px", width: "50%", float: "left" }}
        >
          <tbody>
            <tr></tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Goal Name : </label>
              </td>

              <td className="candidate-align ">{values.goalName}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Minimum Duration : </label>
              </td>

              <td className="candidate-align">{values.minDuration}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Maximum Duration : </label>
              </td>
              <td>{values.maxDuration}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Short Description : </label>
              </td>

              <td className="candidate-align">{values.shortDescription}</td>
            </tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Long Description : </label>
              </td>

              <td className="candidate-align">
                <TextField
                  variant="standard"
                  id="longDescription"
                  name="longDescription"
                  placeholder="Goal Long Desc"
                  size="medium"
                  margin="dense"
                  fullWidth={true}
                  multiline
                  rows={3}
                  value={values.longDescription}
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
            <tr></tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Goal Status : </label>
              </td>
              <td className="candidate-align ">
                {values.goalStatus === true ? "True" : "False"}
              </td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Created Date : </label>
              </td>
              <td className="candidate-align">{values.createdDate}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Updated Date : </label>
              </td>
              <td className="candidate-align">{values.updatedDate}</td>
            </tr>
          </tbody>
        </table>
        <div style={{ marginTop: "18%", float: "right" }}></div>
      </div>
    </div>
  );
};

export default DetailedGoal;
