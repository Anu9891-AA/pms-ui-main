import React, { useEffect, useState } from "react";
import Table from "../Table/index";
import { connect } from "react-redux";
import { availableMasterPlan } from "./../../selectors/selectPlan";

const ViewPlan = ({ dataFeed, goalId, planId }) => {
  const [plan, setPlan] = useState(dataFeed || []);
  const [goaly, setGoaly] = useState(goalId);

  useEffect(() => {
    if (goaly !== -1 && goaly !== goalId) {
      setPlan(dataFeed || []);
    }
  }, [dataFeed]);

  useEffect(() => {
    if (planId === -1) {
      setPlan(dataFeed || []);
    }
  }, [dataFeed]);

  const planColumn = [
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
      accessor: "shortDescription",
    },
    {
      Header: "Long Description",
      accessor: "longDescription",
    },
    {
      Header: "Goal",
      accessor: "goalId",
    },
    // {
    //   Header: "Status Flag",
    //   accessor: "statusFlag",
    // },
  ];

  return (
    <div style={{ paddingLeft: "10px", marginBottom: "250px" }}>
      <Table
        hiddenColumns={["goalId"]}
        title={"Plan"}
        columnFeed={planColumn}
        dataFeed={plan}
        planId={planId}
      />
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    dataFeed: availableMasterPlan(state),
    goalId: state.goal.selectedGoal,
    planId: state.plan.selectedPlan,
    // message: state.user.message,
  };
};

export default connect(mapStateToProps, null)(ViewPlan);
