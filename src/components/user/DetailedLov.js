import React from "react";

const DetailedLov = ({ isEdit, isView, values }) => {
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
        View List of Values
      </h3>
      <div>
        <table
          className="table table-bordered"
          style={{ cellSpacing: "3px", width: "50%", float: "left" }}
        >
          <tbody>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Type : </label>
              </td>
              <td className="candidate-align">{values.type}</td>
            </tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Value : </label>
              </td>
              <td className="candidate-align">{values.value}</td>
            </tr>

            <tr>
              <td style={{ textAlign: "right" }}>
                <label> Description : </label>
              </td>
              <td className="candidate-align">{values.description || ""}</td>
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
                <label>Lov Key : </label>
              </td>
              <td className="candidate-align">{values.key}</td>
            </tr>
            <tr>
              <td style={{ textAlign: "right" }}>
                <label>Status : </label>
              </td>

              <td className="candidate-align">
                {values.status === true ? "Active" : "InActive"}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default DetailedLov;
