import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { getInternPlan } from "./../../actions/planIntern";
import Table from "../Table/index";
import { getPlan } from "../../selectors/selectMngIntern";

const ViewInternPlan = ({ dataFeed, sendMsg }) => {
  const [plan, setPlan] = useState(dataFeed);

  useEffect(() => {
    setPlan(dataFeed);
  }, [dataFeed]);

  useEffect(() => {
    sendMsg();
  }, []);

  const planColumnFeed = [
    {
      Header: "Intern Name",
      accessor: "internName",
    },
    {
      Header: "Plan Name",
      accessor: "name",
    },
    {
      Header: "Plan Level",
      accessor: "level",
    },
    {
      Header: "Short Description",
      accessor: "description",
    },
    {
      Header: "Scope",
      accessor: "scope",
    },
    {
      Header: "Goal",
      accessor: "goalId",
    },
    {
      Header: "Goal Name",
      accessor: "goalName",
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
      <h3>Intern-Plan</h3>
      <Table
        hiddenColumns={["goalId"]}
        title={"Intern-Plan"}
        columnFeed={planColumnFeed}
        dataFeed={plan || []}
      />
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    dataFeed: getPlan(state, "view"),
    // message: state.user.message,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    sendMsg: (x) => {
      dispatch(getInternPlan());
    },
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(ViewInternPlan);
