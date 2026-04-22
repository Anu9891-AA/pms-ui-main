import {
  GET_ALL_INTERN_PLAN,
  GET_ALL_INTERN_PLAN_SUCCESS,
  GET_ALL_INTERN_PLAN_ERROR,
} from "../actions/action";

/***
 * default Intern Action is nothing but an Planning in web page...
 */
const internPlan = {
  internName: "",
  prgmName: "",
  careerGoal: "",
  deadlineDate: "",
  mentorName: "",
  status: "",
  techSupervisor: "",
  internPlanCreationDate: "",
  internPlanUpdatedDate: "",
  detailedComments: "",
};

const initialStateValue = {
  internPlanLoading: false,
  internPlanError: false,
  internPlans: [],
};

export const internPlanReducer = (state = initialStateValue, action) => {
  // console.log("action from internPlan REducer...", action);
  switch (action.type) {
    case GET_ALL_INTERN_PLAN:
      return { ...state, internPlanLoading: true, internPlanError: false };
    case GET_ALL_INTERN_PLAN_SUCCESS:
      return {
        ...state,
        internPlans: action.internPlan,
        internPlanLoading: false,
        internPlanError: false,
      };
    case GET_ALL_INTERN_PLAN_ERROR:
      return { ...state, internPlanError: true };

    default:
      return state;
  }
};
