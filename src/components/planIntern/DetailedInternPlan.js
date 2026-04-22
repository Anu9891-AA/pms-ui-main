import React from "react";
import moment from "moment";

const DetailedInternPlan = ({ values }) => {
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
          View Intern Plan Information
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

                <td className="candidate-align">{values.description}</td>
              </tr>
            </tbody>
          </table>
          <table
            className="table table-bordered"
            style={{ cellSpacing: "3", width: "50%", float: "right" }}
          >
            <tbody>
              <tr></tr>

              {/* <tr>
                <td style={{ textAlign: "right" }}>
                  <label>Intern Name : </label>
                </td>

                <td className="candidate-align">{values.internName}</td>
              </tr> */}

              {/* <tr>
                <td style={{ textAlign: "right" }}>
                  <label>Intern Goal : </label>
                </td>

                <td className="candidate-align">
                  {values.goalName !== undefined ? values.goalName : ""}
                </td>
              </tr> */}

              <tr>
                <td style={{ textAlign: "right" }}>
                  <label>Created By : </label>
                </td>

                <td className="candidate-align">{values.createdBy}</td>
              </tr>

              <tr>
                <td style={{ textAlign: "right" }}>
                  <label>Updated By : </label>
                </td>

                <td className="candidate-align">{values.updatedBy}</td>
              </tr>

              {/* <tr>
                <td style={{ textAlign: "right" }}>
                  <label>Created Date : </label>
                </td>

                <td className="candidate-align">
                  {values.createdDate !== ""
                    ? moment(values.createdDate).format("MM/DD/YYYY").toString()
                    : ""}
                </td>
              </tr>

              <tr>
                <td style={{ textAlign: "right" }}>
                  <label>Updated Date : </label>
                </td>

                <td className="candidate-align">
                  {values.updatedDate !== ""
                    ? moment(values.updatedDate).format("MM/DD/YYYY").toString()
                    : ""}
                </td>
              </tr> */}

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

export default DetailedInternPlan;
