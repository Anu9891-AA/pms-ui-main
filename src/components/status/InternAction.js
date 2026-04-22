import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Table from "../Table/index";
import { openModal } from "../../actions/util";
import makeDataLevel from "./makeDataAction";

const InternAction = () => {
  //to dispatch action to the redux...
  const dispatch = useDispatch();

  //to get the data from the store...
  // const dataFeed = useSelector((state) => state.intern.interns);
  const [dataFeed, setData] = React.useState(
    React.useMemo(() => makeDataLevel(20), [])
  );

  //state...
  const [interns, setInterns] = useState(undefined);
  const [intern, setIntern] = useState([]);

  //tracking internData...
  useEffect(() => {
    console.log("effect...", dataFeed);
    return () => {
      setInterns({
        interns: dataFeed,
      });
    };
  }, [dataFeed]);

  const onRowClick = (cell) => {
    const { row } = cell;
    const { original } = row;
    setIntern({
      intern: original,
    });
    dispatch(openModal(true));
    return original;
  };

  console.log("value from store...", Object.keys(dataFeed[0]));

  const onBoardingColumn = [
    {
      Header: "Program Name",
      accessor: "prgmName",
    },
    {
      Header: "Activity Name",
      accessor: "activityName",
    },
    {
      Header: "Sequence No",
      accessor: "SeqNo",
    },
    {
      Header: "Program No",
      accessor: "prgmNo",
    },
    {
      Header: "Activity Type",
      accessor: "activityType",
    },
    {
      Header: "Action Creation Date",
      accessor: "actCreationDate",
    },
    {
      Header: "Short Comments",
      accessor: "actShrtComments",
    },
    {
      Header: "Long Description",
      accessor: "actLongDescription",
    },
    {
      Header: "Action Status Flg",
      accessor: "actStatusFlg",
    },
  ];

  return (
    <div style={{ paddingLeft: "10px" }}>
      <h2>Action</h2>
      <Table
        hiddenColumns={["actLongDescription", "prgmNo", "activityType"]}
        title={"Action"}
        columnFeed={onBoardingColumn}
        dataFeed={dataFeed}
      />
    </div>
  );
};

export default InternAction;
