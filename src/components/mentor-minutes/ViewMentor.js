import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { getMentor } from "../../selectors/selectMngIntern";
import Table from "../Table/index";

const Mentor = ({ dataFeed }) => {
  const [mentor, setMentor] = useState(dataFeed);
  const [filter, setFilterValue] = useState("SELECT");

  //method for firing the filter
  const filterUpdate = (id) => {
    setFilterValue(id);
    if (id !== "SELECT") {
      let data = dataFeed.filter((e) => e.internId === id);
      if (data) {
        setMentor(data);
      } else {
        setMentor([]);
      }
    } else {
      setMentor(dataFeed);
    }
  };

  useEffect(() => {
    if (filter === "SELECT") {
      setMentor(dataFeed);
    } else {
      let data = dataFeed.filter((e) => e.internId === filter);
      setMentor(data);
    }
  }, [dataFeed]);

  const mentorColumnFeed = [
    {
      Header: "Intern Id",
      accessor: "internId",
    },
    {
      Header: "Intern Name",
      accessor: "internName",
    },
    {
      Header: "Mentor Name",
      accessor: "mentor",
    },
    {
      Header: "Total Hours",
      accessor: "totalHours",
    },
    {
      Header: "Total Duration",
      accessor: "totalDuration",
    },
    {
      Header: "Meeting Date",
      accessor: "date",
    },
    {
      Header: "Intern Email",
      accessor: "internEmail",
    },
    {
      Header: "Mentor Comments",
      accessor: "description",
    },
  ];

  return (
    <>
      <div
        style={{
          paddingLeft: "21px",
          marginBottom: "70px",
          marginRight: "25px",
        }}
      >
        <h5 style={{ fontSize: "16px", paddingLeft: "2px" }}>
          Mentor Minutes{" "}
        </h5>
        <Table
          hiddenColumns={[
            "date",
            // "description",
            "updatedby",
            "createdby",
            "internId",
            "internEmail",
            // "internName",
            // "totalHours",
            // "totalDuration",
          ]}
          title={"Mentor"}
          internDrpFilter={filter}
          setFilter={filterUpdate}
          columnFeed={mentorColumnFeed}
          dataFeed={mentor || []}
        />
        <p>. </p>
        <p> .</p>
        <p> .</p>
      </div>
    </>
  );
};

const mapStateToProps = (state) => {
  return {
    dataFeed: getMentor(state, "View Mentor"),
    // mentors: state.mentor.mentors,
    // dataFeed: state.mentor.mentors,
  };
};

export default connect(mapStateToProps, null)(Mentor);
