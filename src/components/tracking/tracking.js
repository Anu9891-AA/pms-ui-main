import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Table from "../Table/index";
import { openModal } from "../../actions/util";
import makeDataLevel from "./makeDataTracking";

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

  const onBoardingColumn = [
    {
      Header: "Intern Name",
      accessor: "internName",
    },
    {
      Header: "Program Name",
      accessor: "prgmName",
    },
    {
      Header: "Career Goal",
      accessor: "careerGoal",
    },
    {
      Header: "Deadline Date",
      accessor: "deadlineDate",
    },
    {
      Header: "Mentor Name",
      accessor: "mentorName",
    },
    {
      Header: "Technical Supervisor",
      accessor: "techSupervisor",
    },
    {
      Header: "Plan Detailed Comments",
      accessor: "plnDetailedComments",
    },
    {
      Header: "plnInternDescription",
      accessor: "plnInternDescription",
    },
    {
      Header: "Status Flag",
      accessor: "plnStatusFlg",
    },
  ];

  return (
    <div style={{ paddingLeft: "10px" }}>
      <h2>Tracking</h2>
      <Table
        hiddenColumns={[]}
        title={"Tracking"}
        columnFeed={onBoardingColumn}
        dataFeed={dataFeed}
      />
    </div>
  );
};

export default InternAction;
