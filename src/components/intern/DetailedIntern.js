import React from "react";
import moment from "moment";

const DetailedIntern = ({ isEdit, isView, values, availableGoals }) => {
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
          View Intern Information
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
                <label>First Name : </label>
              </td>
              <td className="candidate-align"> {values.firstName}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Last Name : </label>
              </td>
              <td className="candidate-align "> {values.lastName}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Phone : </label>
              </td>
              <td className="candidate-align"> {values.phone}</td>
            </tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Email : </label>
              </td>
              <td className="candidate-align"> {values.email}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Intern Start Date : </label>
              </td>
              <td className="candidate-align">
                {" "}
                {values.startDate !== ""
                  ? moment(values.startDate).format("MM/DD/YYYY")
                  : ""}
              </td>
            </tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Intern End Date : </label>
              </td>
              <td className="candidate-align">
                {" "}
                {values.endDate !== ""
                  ? moment(values.endDate).format("MM/DD/YYYY")
                  : ""}
              </td>
            </tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Address : </label>
              </td>

              <td className="candidate-align"> {values.address}</td>
            </tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>City : </label>
              </td>
              <td className="candidate-align"> {values.city}</td>
            </tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>State : </label>
              </td>
              <td className="candidate-align"> {values.state}</td>
            </tr>
          </tbody>
        </table>
        <table
          className="table table-bordered"
          style={{ cellSpacing: "3px", width: "50%", float: "right" }}
        >
          <tbody>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Zipcode : </label>
              </td>
              <td className="candidate-align"> {values.zipcode}</td>
            </tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Country : </label>
              </td>
              <td className="candidate-align"> {values.country}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Skype Id : </label>
              </td>
              <td className="candidate-align"> {values.skypeId}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Career Goal : </label>
              </td>
              <td className="candidate-align"> {values.goalName}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Flag : </label>
              </td>
              <td className="candidate-align">
                {" "}
                {values.status === true ? "Active" : "InActive"}
              </td>
            </tr>

            {isView === true && (
              <tr>
                <td style={{ textAlign: "right" }}>
                  <label>Created By : </label>
                </td>
                <td className="candidate-align">{values.createdBy}</td>
              </tr>
            )}

            {isView === true && (
              <tr>
                <td style={{ textAlign: "right" }}>
                  <label>Updated By : </label>
                </td>
                <td className="candidate-align">{values.updatedBy}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DetailedIntern;
