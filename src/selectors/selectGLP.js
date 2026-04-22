export const availableGoal = (internGoals, internId) => {
  let goals = internGoals;
  return goals.filter((e) => {
    if (e.internId === internId) {
      return e;
    }
  });
};

export const availablePlan = (internPlans, internId) => {
  let plans = internPlans;
  return plans.map((e) => {
    return e;
  });
};

export const availableAction = (state, internId) => {
  let actions = state.internActions.internActions;
  return actions.map((e) => {
    return e;
  });
};
