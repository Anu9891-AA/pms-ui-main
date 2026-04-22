import React from "react";
import TextField from "@material-ui/core/TextField";

const PlanForm = ({ values }) => {
  return (
    <>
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
            // paddingTop: "30px",
            // marginLeft: "30%",
            // marginRight: "30%",
            paddingLeft: "355px",
          }}
        >
          View Plan Information
        </h3>
        <div>
          <table
            className="table table-bordered"
            style={{ cellSpacing: "3px", width: "50%", float: "left" }}
          >
            <tbody>
              <tr></tr>
              <tr>
                <td style={{ textAlign: "right" }}>
                  <label>Plan Name : </label>
                </td>

                <td className="candidate-align ">{values.name}</td>
              </tr>

              <tr>
                <td style={{ textAlign: "right" }}>
                  <label>Plan Level : </label>
                </td>

                <td className="candidate-align">{values.level}</td>
              </tr>

              <tr>
                <td style={{ textAlign: "right" }}>
                  <label>Plan Scope : </label>
                </td>

                <td className="candidate-align">{values.scope}</td>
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
                    rows={4}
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
                  <label>Goal : </label>
                </td>

                <td className="candidate-align">
                  {values.goal !== undefined ? values.goal.goalName : "--"}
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

              <tr>
                <td style={{ textAlign: "right" }}>
                  <label>Status Flag : </label>
                </td>

                <td className="candidate-align">
                  {values.status === true ? "Active" : "InActive"}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <br></br>
      </div>
    </>
  );
};

export default PlanForm;
