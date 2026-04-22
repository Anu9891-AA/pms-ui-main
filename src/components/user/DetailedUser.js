import React from "react";

const DetailedUser = ({ isEdit, isView, values }) => {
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
        View User Information
      </h3>
      <div>
        <table
          className="table table-bordered"
          style={{ cellSpacing: "3px", width: "50%", float: "left" }}
        >
          <tbody>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>User Id * : </label>
              </td>
              <td className="candidate-align">{values.userEmail}</td>
            </tr>

            {/* <tr>
              <td style={{ textAlign: "right" }}>
                <label>User Password *: </label>
              </td>
              <td className="candidate-align">{values.userPassword}</td>
            </tr> */}

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>First Name * : </label>
              </td>
              <td className="candidate-align">{values.userFirstName || ""}</td>
            </tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Last Name * : </label>
              </td>
              <td className="candidate-align">{values.userLastName || ""}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Primary Phone * : </label>
              </td>
              <td className="candidate-align">
                {values.userPrimaryPhone || ""}
              </td>
            </tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>User Role * : </label>
              </td>
              <td>{values.userRole}</td>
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
                <label>User Location * : </label>
              </td>
              <td className="candidate-align">{values.userLocation}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Reset Question 1 * : </label>
              </td>
              <td className="candidate-align">{values.resetQuestion1}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Reset Question 2 * : </label>
              </td>
              <td className="candidate-align">{values.resetQuestion2 || ""}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Reset Ans 1 * : </label>
              </td>
              <td className="candidate-align">{values.resetans1 || ""}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Reset Ans 2 * : </label>
              </td>
              <td className="candidate-align">{values.resetans2 || ""}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Secondary Phone : </label>
              </td>
              <td className="candidate-align">{values.userSecondaryPhone}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default DetailedUser;
