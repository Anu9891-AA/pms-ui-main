export const technicalSupervisor = (lovs) => {
  let supervisors = lovs.filter((e) => {
    if (e.status === true && e.type === "supervisor") {
      e.supervisorname = e.value;
      e.id = e.key;
    }
    return e;
  });

  return supervisors;
};

export const technicalSupport = (lovs) => {
  let supports = lovs.filter((e) => {
    if (e.status === true && e.type === "techSupport") {
      e.supervisorname = e.value;
      e.id = e.key;
    }
    return e;
  });

  return supports;
};

export const availableMentors = (lovs) => {
  let mentors = lovs.filter((e) => {
    if (e.status === true && e.type === "mentor") {
      e.mentorName = e.value;
      e.id = e.key;
    }
    return e;
  });

  return mentors;
};

export const availableCouncillors = (lovs) => {
  let councillors = lovs.filter((e) => {
    if (e.status === true && e.type === "councillor") {
      e.councillorName = e.value;
      e.id = e.key;
    }
    return e;
  });

  return councillors;
};

export const getAllLovs = (state) => {
  return state.util.lovs;
};

export const availableGoals = (state) => {
  let goals = state.goal.goals;
  return goals.map((e) => {
    let goal = {};
    goal.id = e.id;
    goal.goalName = e.goalName;
    return goal;
  });
};

export const availablePlans = (state) => {
  let plans = state.plan.plans;
  let x = plans.map((e) => {
    let action = {};
    action.id = e.id;
    action.planName = e.name;
    return action;
  });
  return x;
};

export const availableInterns = (state) => {
  let interns = state.intern.interns;
  let x = interns.map((e) => {
    let j = {};
    j.id = e.id;
    j.name = e.lastName + " " + e.firstName;
    j.email = e.email;
    return j;
  });
  return x;
};
