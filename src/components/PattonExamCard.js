import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import React, { useEffect } from "react";
import Question from "./../components/punchbag/Question";
import QuestionCount from "./../components/punchbag/QuestionCount";
import AnswerOption from "./../components/punchbag/AnswerOption";

const useStyles = makeStyles({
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

const PattonExamCard = ({ question, questionId, questionTotal }) => {
  const classes = useStyles();
  const bull = <span className={classes.bullet}>•</span>;

  return (
    <div style={{ paddingLeft: "10px", marginBottom: "5px" }}>
      <Card className={classes.root}>
        <CardContent>
          <Typography variant="h9" component="h9">
            Punch Bag :
          </Typography>
          <Typography variant="h9" component="h9">
            <QuestionCount counter={questionId} total={questionTotal} />
          </Typography>
          <Typography style={{ fontSize: "10px" }} variant="h9" component="h9">
            <Question content={question} />
          </Typography>
          <Typography variant="h9" component="h9">
            {/* <ul className="answerOptions">
              {props.answerOptions.map(renderAnswerOptions)}
            </ul> */}
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
};

export default PattonExamCard;
