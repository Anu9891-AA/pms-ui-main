import React from "react";
import TextField from "@material-ui/core/TextField";

const DetailedGoalAction = ({ isEdit, isView, values }) => {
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
          // paddingTop: "30px",
          // marginLeft: "30%",
          // marginRight: "30%",
          paddingLeft: "355px",
        }}
      >
        View Action Information
      </h3>
      {/* <pre> {JSON.stringify(values, null, 2)}</pre> */}
      <div>
        <table
          className="table table-bordered"
          style={{ cellSpacing: "3px", width: "50%", float: "left" }}
        >
          <tbody>
            <tr></tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Action Name : </label>
              </td>
              <td className="candidate-align">{values.name}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Type : </label>
              </td>
              <td className="candidate-align">{values.type}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Sequence No : </label>
              </td>
              <td className="candidate-align ">{values.seqNo}</td>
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
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Plan : </label>
              </td>
              <td>{values.plan !== undefined ? values.plan.name : ""}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Creation Date : </label>
              </td>
              <td>{values.createdDate}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Updated Date : </label>
              </td>
              <td>{values.updatedDate}</td>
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
        <div style={{ marginTop: "18%", float: "right" }}></div>
      </div>
    </div>
  );
};

export default DetailedGoalAction;
