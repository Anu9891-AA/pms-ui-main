import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import Table from "../Table/index";
import { availableMasterGoal } from "../../selectors/selectGoal";
import { getAllGoal, selectedGoal } from "../../actions/goal";
import { getAllPlan, selectedPlan } from "../../actions/plan";

const ViewGoal = ({ dataFeed, sendMsg }) => {
  const [goal, setGoal] = useState(dataFeed || []);

  useEffect(() => {
    sendMsg();
    setGoal(dataFeed || []);
  }, [dataFeed]);

  const goalsColumn = [
    {
      Header: "Goal Name",
      accessor: "goalName",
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
      Header: "Min Duration",
      accessor: "minimumDuration",
    },
    {
      Header: "Max Duration",
      accessor: "maximumDuration",
    },
    {
      Header: "Goal Status",
      accessor: "goalStatus",
    },
    {
      Header: "Creation Date",
      accessor: "createdDate",
    },
    {
      Header: "Updated Date",
      accessor: "updatedDate",
    },
  ];

  return (
    <div style={{ paddingLeft: "10px", marginBottom: "250px" }}>
      <Table
        title={"Goal"}
        columnFeed={goalsColumn}
        dataFeed={goal}
        hiddenColumns={[
          "goalStatus",
          "createdDate",
          "updatedDate",
        ]}
      />
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    dataFeed: availableMasterGoal(state),
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    sendMsg: (x) => {
      dispatch(selectedGoal(-1));
      dispatch(selectedPlan(-1));
    },
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(ViewGoal);
