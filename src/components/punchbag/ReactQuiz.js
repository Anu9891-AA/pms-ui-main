import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import React from "react";
import Quiz from "react-quiz-component";
import { connect } from "react-redux";
import { availableQuestion } from "./../../selectors/selectQuestion";
import { dummyQuestions } from "./MockQuestions";

const CustomResultPage = ({ obj }) => {
  const [result, setResult] = React.useState(obj);

  React.useEffect(() => {
    setResult(obj);
  }, [obj]);

  const classes = makeStyles({
    root: {
      minWidth: 275,
      // paddingLeft: 120,
      paddingLeft: 20,
      // paddingBottom: 10,
    },
    bullet: {
      display: "inline-block",
      margin: "0 2px",
      transform: "scale(0.8)",
    },
    title: {
      fontSize: 14,
    },
    pos: {
      marginBottom: 12,
    },
  });

  return (
    <div>
      <div
        style={{
          paddingLeft: "30px",
          paddingRight: "30px",
          marginTop: "10px",
          marginBottom: "5px",
          fontFamily: `"SF Pro Text", "Myriad Set Pro", "SF Pro Icons", "Helvetica Neue",
        "Helvetica", "Arial", "sans-serif"`,
        }}
      >
        <Card>
          <CardContent>
            <Typography
              className={classes.title}
              style={{ paddingLeft: "450px" }}
            >
              Punch Bag Summary:
              <p></p>
            </Typography>
            <Typography variant="h9" component="h9" gutterBottom>
              Total no of questions : {obj.numberOfQuestions}
              <p></p>
              No of questions correctly Answered : {obj.numberOfCorrectAnswers}
              <p></p>
              No of questions wrongly Answered : {obj.numberOfIncorrectAnswers}
              <p></p>
              Gained/ Total Points : {obj.correctPoints} / {obj.totalPoints}
              <p></p>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const ReactQuiz = ({ quiz }) => {
  const [result, setResult] = React.useState(0);
  const [quizResult, setQuizResult] = React.useState({});

  const onCompleteAction = (obj) => {
    if (obj !== undefined) {
      setResult(1);
      setQuizResult(obj);
    }
  };

  return (
    <div>
      <div
        style={{
          // paddingLeft: "450px",
          fontSize: "10px",
          fontFamily: `"SF Pro Text", "Myriad Set Pro", "SF Pro Icons", "Helvetica Neue",
     "Helvetica", "Arial", "sans-serif"`,
        }}
      >
        <Quiz
          quiz={quiz}
          showDefaultResult={false}
          continueTillCorrect={true}
          shuffle={true}
          onComplete={onCompleteAction}
        />
        <p>{"   "}</p>
      </div>
      {result > 0 && <CustomResultPage obj={quizResult} />}
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    quiz: availableQuestion(dummyQuestions, "patton"),
  };
};

export default connect(mapStateToProps, null)(ReactQuiz);
