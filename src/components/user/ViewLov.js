import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { viewLov } from "../../actions/util";
import { getAllLovs } from "./../../selectors/dropdown";
import Table from "../Table/index";
import ErBndry from "../error/ErrorBoundry";
import { getAllUser } from "../../actions/user";

const ViewLov = (props) => {
  const { dataFeed, sendMsg } = props;

  const [lovs, setLovs] = useState(dataFeed);

  useEffect(() => {
    setLovs(dataFeed);
  }, [dataFeed]);

  useEffect(() => {
    sendMsg();
  }, []);

  const columnFeed = [
    {
      Header: "Type",
      accessor: "type",
    },
    {
      Header: "Description",
      accessor: "description",
    },
    {
      Header: "Key",
      accessor: "key",
    },
    {
      Header: "Value",
      accessor: "value",
    },
    {
      Header: "Status",
      accessor: "status",
    },
  ];

  const title = "LOV";
  return (
    <ErBndry>
      <div>
        <Table
          toolbarEnable={"User"}
          columnFeed={columnFeed}
          dataFeed={lovs || []}
          hiddenColumns={["status"]}
          title={"List Of Values"}
        />
        <div>
          <p> </p>
        </div>
      </div>
    </ErBndry>
  );
};

const mapDispatchToProps = (dispatch) => {
  return {
    sendMsg: (x) => {
      dispatch(viewLov());
      dispatch(getAllUser());
    },
  };
};

const mapStateToProps = (state) => {
  return {
    dataFeed: getAllLovs(state),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(ViewLov);
