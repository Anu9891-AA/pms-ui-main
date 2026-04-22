import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { getAllQuestion } from "../../actions/question.js";
import Table from "./../Table/index";
// import ErBndry from "./../error/ErrorBoundry";

const ViewQuestion = (props) => {
  const { dataFeed, sendMsg } = props;

  const [questions, setQuestions] = useState(dataFeed);

  useEffect(() => {
    setQuestions(dataFeed);
  }, [dataFeed]);

  useEffect(() => {
    sendMsg();
  }, []);

  const columnFeed = [
    {
      Header: "Question Id",
      accessor: "id",
    },
    {
      Header: "Type",
      accessor: "questionType",
    },
    {
      Header: "Question",
      accessor: "question",
    },
    {
      Header: "Credit",
      accessor: "point",
    },
    {
      Header: "Module",
      accessor: "module",
    },
  ];

  return (
    // <ErBndry>
    <div style={{ paddingLeft: "10px", marginBottom: "250px" }}>
      <Table
        columnFeed={columnFeed}
        dataFeed={questions || []}
        hiddenColumns={["options", "Answers", "id"]}
        title={"QBank"}
      />
    </div>
    // </ErBndry>
  );
};

const mapDispatchToProps = (dispatch) => {
  return {
    sendMsg: (x) => {
      dispatch(getAllQuestion());
    },
  };
};

// const dataFeed = useSelector((state) => state.user.questions);
const mapStateToProps = (state) => {
  return {
    dataFeed: state.question.questions,
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(ViewQuestion);
