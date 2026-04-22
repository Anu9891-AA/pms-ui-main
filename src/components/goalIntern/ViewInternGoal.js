import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { getAllInternGoal } from "./../../actions/goalIntern";
import { getGoal } from "./../../selectors/selectMngIntern";
import Table from "../Table/index";

const ViewInternGoal = ({ dataFeed, sendMsg }) => {
  const [internGoal, setInternGoal] = useState(dataFeed);

  useEffect(() => {
    setInternGoal(dataFeed);
  }, [dataFeed]);

  useEffect(() => {
    sendMsg();
  }, []);

  const internGoalColumn = [
    {
      Header: "Intern Id",
      accessor: "internId",
    },
    {
      Header: "Intern Name",
      accessor: "internName",
    },
    {
      Header: "Goal Name",
      accessor: "goalName",
    },
    {
      Header: "Start Date",
      accessor: "startDate",
    },
    {
      Header: "End Date",
      accessor: "endDate",
    },
    {
      Header: "Goal-Supervisor",
      accessor: "supervisor",
    },
    {
      Header: "Goal-Mentor",
      accessor: "mentor",
    },
    {
      Header: "Goal-Councillor",
      accessor: "councillor",
    },
  ];

  return (
    <div
      style={{
        paddingLeft: "21px",
        marginBottom: "250px",
        marginRight: "25px",
      }}
    >
      <h3>Intern-Goal</h3>
      <Table
        title={"Intern-Goal"}
        columnFeed={internGoalColumn}
        dataFeed={internGoal || []}
        hiddenColumns={["goalId", "internId"]}
      />
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    dataFeed: getGoal(state, "view"),
    // message: state.user.message,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    sendMsg: (x) => {
      dispatch(getAllInternGoal());
    },
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(ViewInternGoal);
