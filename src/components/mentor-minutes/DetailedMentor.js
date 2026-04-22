import React from "react";
import moment from "moment";
import TextField from "@material-ui/core/TextField";

const DetailedMentor = ({ values }) => {
  return (
    <>
      <div
        style={{
          alignContent: "center",
          backgroundColor: "#f6f7f7",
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
          View Intern Mentor Minutes
        </h3>
        <div>
          <table
            className="table table-bordered"
            style={{ cellSpacing: "3px", width: "50%", float: "left" }}
          >
            <tbody>
              <tr>
                <td style={{ textAlign: "right" }}>
                  <label>Intern Id : </label>
                </td>
                <td className="candidate-align">{values.internId}</td>
              </tr>

              {/* <tr>
                <td style={{ textAlign: "right" }}>
                  <label>Intern Name : </label>
                </td>
                <td className="candidate-align">{values.internName}</td>
              </tr> */}

              <tr>
                <td style={{ textAlign: "right" }}>
                  <label>Mentor Name: </label>
                </td>
                <td className="candidate-align">{values.mentor}</td>
              </tr>

              <tr>
                <td style={{ textAlign: "right" }}>
                  <label>Meeting Date : </label>
                </td>

                <td className="candidate-align " style={{ width: "193px" }}>
                  {values.date !== ""
                    ? moment(values.date).format("MM/DD/YYYY").toString()
                    : ""}
                </td>
              </tr>

              <tr>
                <td style={{ textAlign: "right" }}>
                  <label>Hours : </label>
                </td>
                <td className="candidate-align">{values.totalHours}</td>
              </tr>

              <tr>
                <td style={{ textAlign: "right" }}>
                  <label>Comments : </label>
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
                    value={values.description}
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
              {/* <tr>
                <td style={{ textAlign: "right" }}>
                  <label>Intern Email : </label>
                </td>
                <td className="candidate-align">{values.internEmail}</td>
              </tr> */}
              <tr>
                <td style={{ textAlign: "right" }}>
                  <label>Total Duration : </label>
                </td>
                <td className="candidate-align">{values.totalDuration}</td>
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
            </tbody>
          </table>
        </div>
        <div>
          <p></p>
        </div>
        <div>
          <p></p>
        </div>
        <div>
          <p></p>
        </div>
      </div>
    </>
  );
};

export default DetailedMentor;
