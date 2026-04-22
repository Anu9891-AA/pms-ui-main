import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import Table from "../Table/index";
import { availableMasterAction } from "./../../selectors/selectAction";
import makeDataLevel from "./makeDataAction";

const ViewGoalAction = ({ dataFeed, change }) => {
  const [action, setAction] = useState(dataFeed || []);

  useEffect(() => {
    setAction(dataFeed || []);
  }, [dataFeed, change]);

  const goalActionColumns = [
    {
      Header: "Action Name",
      accessor: "name",
    },
    {
      Header: "Sequence No",
      accessor: "seqNo",
    },
    {
      Header: "Action Type",
      accessor: "type",
    },
    {
      Header: "Plan No",
      accessor: "planId",
    },
    {
      Header: "Created Date",
      accessor: "createdDate",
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
      Header: "Short Description",
      accessor: "shortDescription",
    },
    {
      Header: "Long Description",
      accessor: "longDescription",
    },
    {
      Header: "Status",
      accessor: "status",
    },
    // {
    //   Header: "Status Flag",
    //   accessor: "statusFlag",
    // },
  ];

  return (
    <>
      <div style={{ paddingLeft: "10px", marginBottom: "250px" }}>
        <Table
          hiddenColumns={["longDescription", "status", "planId", "createdDate"]}
          title={"Action"}
          columnFeed={goalActionColumns}
          dataFeed={action || []}
        />
      </div>
    </>
  );
};

const mapStateToProps = (state) => {
  return {
    dataFeed: availableMasterAction(state),
    change: state.action.goalActions,
    // message: state.user.message,
  };
};

export default connect(mapStateToProps, null)(ViewGoalAction);
