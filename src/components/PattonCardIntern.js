import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import React, { useEffect } from "react";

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

const PattonCardIntern = ({ goalId, planId, goals, plans, dataLength }) => {
  const classes = useStyles();
  const bull = <span className={classes.bullet}>•</span>;

  const [goal, setGoal] = React.useState("Not Selected");
  const [plan, setPlan] = React.useState("Not Selected");

  useEffect(() => {
    if (goal !== goalId) {
      let x = goals.filter((e) => {
        if (e.id === goalId) {
          return e;
        }
      });
      if (x.length > 0) {
        let { goalName } = x[0];
        // console.log("🚀 ~ file: PattonCard.js ~ line 39 ~ x ~ x", goalName);
        setGoal(goalName);
      }
    }

    if (plan !== planId) {
      let y = plans.filter((e) => {
        if (e.internPlan["planId"] === planId) {
          return e;
        }
      });
      if (y.length > 0) {
        let { name } = y[0];
        // console.log("🚀 ~ file: PattonCard.js ~ line 51 ~ y ~ y", name);
        setPlan(name);
      }
    }
  }, [goalId, planId]);

  return (
    <div style={{ paddingLeft: "5px", marginBottom: "20px" }}>
      <Card className={classes.root}>
        <CardContent>
          <Typography variant="h9" component="h9">
            Patton Intern Module Summary:
          </Typography>
          <Typography
            className={classes.title}
            color="textSecondary"
            gutterBottom
          >
            Goal - {goal}
          </Typography>
          <Typography
            className={classes.title}
            color="textSecondary"
            gutterBottom
          >
            Plan - {plan}
          </Typography>
          <Typography
            className={classes.title}
            color="textSecondary"
            gutterBottom
          >
            No Of Rows Affected - {dataLength}
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
};

export default PattonCardIntern;
