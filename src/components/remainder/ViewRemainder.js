import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import Table from "../Table/index";
// import makeDataRemainder from "./makeDataRemainder";

const ViewRemainder = ({ dataFeed }) => {
  // const [dataFeed, setData] = React.useState(
  //   React.useMemo(() => makeDataRemainder(20), [])
  // );
  const [remainder, setRemainder] = useState(dataFeed);

  useEffect(() => {
    setRemainder(dataFeed);
  }, [dataFeed]);

  const remaindersColumn = [
    {
      Header: "Remainder Deadline",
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
      Header: "Remainder Status",
      accessor: "status",
    },
    {
      Header: "Created Date",
      accessor: "createdDate",
    },
    {
      Header: "Updated Date",
      accessor: "updatedDate",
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
      <h3>Remainder</h3>
      <Table
        title={"Remainder"}
        columnFeed={remaindersColumn}
        // dataFeed={dataFeed}
        dataFeed={remainder}
        hiddenColumns={["status"]}
      />
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    dataFeed: state.remainder.remainders,
  };
};

export default connect(mapStateToProps, null)(ViewRemainder);
