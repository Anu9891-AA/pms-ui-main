export const availableInterns = (state) => {
  let interns = state.intern.interns;
  let goals = state.goal.goals;
  return interns.map((e) => {
    let goal = goals.filter((g) => g.id === e.goalId);
    e.goalName = goal.length >= 1 ? goal[0].goalName : "";
    e.name = e.firstName + " " + e.lastName;
    e.email = e.email;
    return e;
  });
};

export const availableInternAction = (state) => {
  let actions = state.manageIntern.manageInternActions;
  let planId = state.manageIntern.selectedInternPlan;
  if (planId === -1) {
    return actions;
  } else if (planId > 0) {
    return actions.filter((e) => planId === e.planId);
  }
};
