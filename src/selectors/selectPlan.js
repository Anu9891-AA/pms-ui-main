export const availableMasterPlan = (state) => {
  let plans = state.plan.plans;
  let goalId = state.goal.selectedGoal;
  if (goalId === -1) {
    return plans;
  } else {
    return plans.filter((e) => goalId === e.goal["id"]);
  }
};
