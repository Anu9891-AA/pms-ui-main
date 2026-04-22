import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import Table from "../Table/index";
import { getAllInternAction } from "./../../actions/goalActionIntern";
import { getAction } from "./../../selectors/selectMngIntern";

const ViewInternGoalAction = ({ dataFeed, sendMsg }) => {
  const [internAction, setInternAction] = useState(dataFeed);

  useEffect(() => {
    setInternAction(dataFeed);
  }, [dataFeed]);

  useEffect(() => {
    sendMsg();
  }, []);

  const internGoalActionColumns = [
    {
      Header: "Action Name",
      accessor: "name",
    },
    {
      Header: "Sequence No",
      accessor: "seqNo",
    },
    {
      Header: "Plan No",
      accessor: "planId",
    },
    {
      Header: "Plan Name",
      accessor: "planName",
    },
    {
      Header: "Activity Type",
      accessor: "type",
    },
    {
      Header: "Deadline",
      accessor: "deadline",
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
      Header: "Submitted Date",
      accessor: "submittedDate",
    },
    {
      Header: "Status",
      accessor: "status",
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
    <>
      <div
        style={{
          paddingLeft: "21px",
          marginBottom: "250px",
          marginRight: "25px",
        }}
      >
        <h3>Intern-Action</h3>
        <Table
          hiddenColumns={[
            "createdDate",
            "updatedDate",
            "longDescription",
            "submittedDate",
            "type",
            "status",
            "planId",
          ]}
          title={"Intern-Action"}
          columnFeed={internGoalActionColumns}
          dataFeed={dataFeed || []}
        />
      </div>
    </>
  );
};

const mapStateToProps = (state) => {
  return {
    dataFeed: getAction(state, "view"),
    // message: state.user.message,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    sendMsg: (x) => {
      dispatch(getAllInternAction());
    },
  };
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(ViewInternGoalAction);
