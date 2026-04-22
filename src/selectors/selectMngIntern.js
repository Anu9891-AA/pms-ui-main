import moment from "moment";

//for selecting the goal with internName
export const getGoal = (state, view) => {
  if (view !== undefined) {
    let interns = state.intern.interns;
    let goal = state.internGoal.internGoals;
    return goal.map((e) => {
      let internVal = interns.filter((c) => c.id === e.internGoal.internId);
      if (internVal.length > 0) {
        e.internName = internVal[0].firstName + "," + internVal[0].lastName;
        e.internEmail = internVal[0].email;
      }
      return e;
    });
  } else {
    let interns = state.intern.interns;
    let goal = state.manageIntern.manageInternGoals;
    return goal.map((e) => {
      let internVal = interns.filter((c) => c.id === e.internId);
      if (internVal.length > 0) {
        e.internName = internVal[0].firstName + "," + internVal[0].lastName;
        e.internEmail = internVal[0].email;
      }
      return e;
    });
  }
};

//for selecting plan with GoalName and internName...
export const getPlan = (state, view) => {
  if (view !== undefined) {
    let plans = state.internPlan.internPlans;
    let goals = state.internGoal.internGoals;
    let intern = state.intern.interns;
    return plans.map((e) => {
      let goal = goals.filter((c) => c.internGoal.goalId === e.goalId);
      let internVal = intern.filter((c) => c.id === e.internId);
      console.log("value of goal...", goal);
      if (goal.length > 0) {
        e.goalName = goal[0].goalName;
      }
      if (internVal.length > 0) {
        e.internName = internVal[0].firstName + "," + internVal[0].lastName;
      }
      return e;
    });
  } else {
    let plans = state.manageIntern.manageInternPlans;
    let goals = state.manageIntern.manageInternGoals;
    let intern = state.intern.interns;
    return plans.map((e) => {
      let goal = goals.filter((c) => c.goalId === e.goalId);
      let internVal = intern.filter((c) => c.id === e.internId);
      if (goal.length > 0) {
        e.goalName = goal[0].goalName;
      }
      if (internVal.length > 0) {
        e.internName = internVal[0].firstName + "," + internVal[0].lastName;
      }

      return e;
    });
  }
};

//for selecting the action status
export const getAction = (state, view) => {
  if (view !== undefined) {
    let plans = state.internPlan.internPlans;
    let actions = state.internAction.internActions;
    return actions.map((e) => {
      let plan = plans.filter((c) => c.planId === e.planId);
      if (plan.length > 0) {
        e.planName = plan[0].name;
      }

      return e;
    });
  } else {
    let plans = state.manageIntern.manageInternPlans;
    let actions = state.manageIntern.manageInternActions;
    return actions.map((e) => {
      let plan = plans.filter((c) => c.planId === e.planId);
      if (plan.length > 0) {
        e.planName = plan[0].name;
      }

      return e;
    });
  }
};

//for selecting the mentor name and Email
export const getMentor = (state, title) => {
  if (title === "View Mentor") {
    let interns = state.intern.interns;
    let mentors = state.mentor.mentors;
    return mentors.map((e) => {
      let internVal = interns.filter((c) => c.id === e.internId);
      if (internVal.length > 0) {
        e.internName = internVal[0].firstName + "," + internVal[0].lastName;
        e.internEmail = internVal[0].email;
      }
      e.meetingDate = moment(e.date).format("MM/DD/YYYY");
      return e;
    });
  } else {
    let interns = state.intern.interns;
    let mentors = state.manageIntern.manageInternMentors;
    return mentors.map((e) => {
      let internVal = interns.filter((c) => c.id === e.internId);
      if (internVal.length > 0) {
        e.internName = internVal[0].firstName + "," + internVal[0].lastName;
        e.internEmail = internVal[0].email;
      }
      // e.date = moment(e.date).format("MM/DD/YYYY");
      // console.log("vallue of mentors...", e);
      e.meetingDate = moment(e.date).format("MM/DD/YYYY");
      return e;
    });
  }
};
