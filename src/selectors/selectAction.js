export const availableMasterAction = (state) => {
  let actions = state.action.goalActions;
  let planId = state.plan.selectedPlan;
  let goalId = state.goal.selectedGoal;
  if (planId === -1 && goalId === -1) {
    return actions;
  } else if (planId !== -1) {
    return actions.filter((e) => planId === e.plan["id"]);
  } else if (goalId !== -1) {
    // Collect all planIds that belong to the selected goal, then filter actions
    const goalPlanIds = new Set(
      state.plan.plans.filter((p) => p.goalId === goalId).map((p) => p.id)
    );
    return actions.filter((e) => goalPlanIds.has(e.plan["id"]));
  }
  return actions;
};
