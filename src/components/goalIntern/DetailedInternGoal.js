import React from "react";
import moment from "moment";

const DetailedGoal = ({ isEdit, isView, values }) => {
  return (
    <div
      style={{
        alignContent: "center",
        // backgroundColor: "#f6f7f7",
        marginBottom: "30%",
      }}
    >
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
          View Intern Goal Information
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
                <label>Intern Goal : </label>
              </td>

              <td className="candidate-align ">{values.goalName}</td>
            </tr>
            {/* <tr>
              <td style={{ textAlign: "right" }}>
                <label>Intern Name : </label>
              </td>

              <td className="candidate-align ">{values.internName}</td>
            </tr> */}

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Goal Description : </label>
              </td>

              <td className="candidate-align">{values.goalDescription}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Start Date : </label>
              </td>

              <td className="candidate-align">{values.startDate}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>End Date : </label>
              </td>

              <td className="candidate-align">{values.endDate}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Supervisor : </label>
              </td>

              <td className="candidate-align">{values.supervisor}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Mentor : </label>
              </td>

              <td className="candidate-align">{values.mentor}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Councillor : </label>
              </td>

              <td className="candidate-align">{values.councillor}</td>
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
                <label>Tech Support : </label>
              </td>

              <td className="candidate-align">{values.techSupport}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Status : </label>
              </td>

              <td className="candidate-align">
                {values.status === true ? "Active" : false}
              </td>
            </tr>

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
                <label>Created Date: </label>
              </td>

              <td className="candidate-align">
                {values.createdDate !== ""
                  ? moment(values.createdDate).format("MM/DD/yyyy")
                  : ""}
              </td>
            </tr> */}

            {/* <tr>
              <td style={{ textAlign: "right" }}>
                <label>Updated Date: </label>
              </td>

              <td className="candidate-align">
                {values.updatedDate !== ""
                  ? moment(values.updatedDate).format("MM/DD/yyyy")
                  : ""}
              </td>
            </tr> */}
          </tbody>
        </table>
        <div style={{ marginBottom: "29%", float: "right" }}></div>
      </div>
    </div>
  );
};

export default DetailedGoal;
