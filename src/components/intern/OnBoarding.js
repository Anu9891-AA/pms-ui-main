import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { availableInterns } from "./../../selectors/selectIntern";
import Table from "./../Table/index";

const OnBoarding = ({ dataFeed }) => {
  const [intern, setIntern] = useState(dataFeed);

  useEffect(() => {
    setIntern(dataFeed);
  }, [dataFeed]);

  const onBoardingColumn = [
    {
      Header: "First Name",
      accessor: "firstName",
    },
    {
      Header: "Last Name",
      accessor: "lastName",
    },
    {
      Header: "Skype Id",
      accessor: "skypeId",
    },
    {
      Header: "Email",
      accessor: "email",
    },
    {
      Header: "Intern Goal",
      accessor: "goalName",
    },
    {
      Header: "Phone",
      accessor: "phone",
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
      <h5 style={{ fontSize: "16px", paddingLeft: "2px" }}>
        Intern-On-Boarding
      </h5>
      <Table
        title={"Intern"}
        columnFeed={onBoardingColumn}
        dataFeed={intern || []}
        hiddenColumns={[]}
      />
      <p></p>
      <p>...</p>
      <p>...</p>
      <p>...</p>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    dataFeed: availableInterns(state),
    // message: state.user.message,
  };
};

export default connect(mapStateToProps, null)(OnBoarding);
