import {
  GET_ALL_MANAGE_INTERN_GOAL,
  GET_ALL_MANAGE_INTERN_GOAL_SUCCESS,
  GET_ALL_MANAGE_INTERN_GOAL_ERROR,
  GET_ALL_MANAGE_INTERN_PLAN,
  GET_ALL_MANAGE_INTERN_PLAN_SUCCESS,
  GET_ALL_MANAGE_INTERN_PLAN_ERROR,
  GET_ALL_MANAGE_INTERN_ACTION,
  GET_ALL_MANAGE_INTERN_ACTION_SUCCESS,
  GET_ALL_MANAGE_INTERN_ACTION_ERROR,
  GET_ALL_MANAGE_INTERN_MENTOR,
  GET_ALL_MANAGE_INTERN_MENTOR_SUCCESS,
  GET_ALL_MANAGE_INTERN_MENTOR_ERROR,
  UPDATE_INTERN_MENTOR_MINUTES,
  UPDATE_INTERN_MENTOR_MINUTES_SUCCESS,
  UPDATE_INTERN_MENTOR_MINUTES_ERROR,
  SELECTED_INTERN_PLAN,
  ADD_INTERN_GOAL,
  ADD_INTERN_GOAL_SUCCESS,
  ADD_INTERN_GOAL_ERROR,
  ADD_INTERN_PLAN,
  ADD_INTERN_PLAN_SUCCESS,
  ADD_INTERN_PLAN_ERROR,
  ADD_INTERN_ACTION,
  ADD_INTERN_ACTION_SUCCESS,
  ADD_INTERN_ACTION_ERROR,
  DELETE_INTERN_GOAL,
  DELETE_INTERN_GOAL_SUCCESS,
  DELETE_INTERN_GOAL_ERROR,
  DELETE_INTERN_PLAN,
  DELETE_INTERN_PLAN_SUCCESS,
  DELETE_INTERN_PLAN_ERROR,
  DELETE_INTERN_ACTION,
  DELETE_INTERN_ACTION_SUCCESS,
  DELETE_INTERN_ACTION_ERROR,
} from "../actions/action";
import { sortBy } from "lodash";
import { manageInternMentor } from "../actions/manageIntern";

/***
 * default Intern Action is nothing but an Planning in web page...
 */
const manageIntern = {};

const initialStateValue = {
  manageInternLoading: false,
  manageInternError: false,
  managemanageInternGoalLoading: false,
  managemanageInternGoalError: false,
  manageInternPlanLoading: false,
  manageInternPlanError: false,
  manageInternActionLoading: false,
  manageInternActionError: false,
  manageInternGoals: [],
  manageInternPlans: [],
  manageInternActions: [],
  manageInternMentors: [],
  selectedInternPlan: -99,
};

export const manageInternReducer = (state = initialStateValue, action) => {
  // console.log("action from manageIntern REducer...", action);
  switch (action.type) {
    case GET_ALL_MANAGE_INTERN_GOAL:
      return { ...state, manageInternLoading: true, manageInternError: false };
    case GET_ALL_MANAGE_INTERN_GOAL_SUCCESS:
      return {
        ...state,
        manageInternGoals: sortBy(action.manageInternGoal, ["id"]),
        manageInternLoading: false,
        manageInternError: false,
      };
    case GET_ALL_MANAGE_INTERN_GOAL_ERROR:
      return { ...state, manageInternError: true };

    case GET_ALL_MANAGE_INTERN_PLAN:
      return { ...state, manageInternLoading: true, manageInternError: false };
    case GET_ALL_MANAGE_INTERN_PLAN_SUCCESS:
      return {
        ...state,
        manageInternPlans: sortBy(action.manageInternPlan, ["goalId", "level"]),
        manageInternLoading: false,
        manageInternError: false,
      };
    case GET_ALL_MANAGE_INTERN_PLAN_ERROR:
      return { ...state, manageInternError: true };

    case GET_ALL_MANAGE_INTERN_ACTION:
      return { ...state, manageInternLoading: true, manageInternError: false };
    case GET_ALL_MANAGE_INTERN_ACTION_SUCCESS:
      const l = action.manageInternAction;
      return {
        ...state,
        manageInternActions: sortBy(action.manageInternAction, [
          "planId",
          "seqNo",
        ]),
        manageInternLoading: false,
        manageInternError: false,
      };
    case GET_ALL_MANAGE_INTERN_ACTION_ERROR:
      return { ...state, manageInternError: true };

    case GET_ALL_MANAGE_INTERN_MENTOR:
      return { ...state, manageInternLoading: true, manageInternError: false };
    case GET_ALL_MANAGE_INTERN_MENTOR_SUCCESS:
      const j = action.manageInternMentor;
      return {
        ...state,
        manageInternMentors: action.manageInternMentor,
        manageInternLoading: false,
        manageInternError: false,
      };
    case GET_ALL_MANAGE_INTERN_MENTOR_ERROR:
      return { ...state, manageInternError: true };

    /**
     * Setting the Intern Plan Id...
     */
    case SELECTED_INTERN_PLAN:
      return {
        ...state,
        selectedInternPlan: action.manageInternPlanId,
      };

    /****
     * For Adding/updating the Intern Goal, if needed...
     *
     */
    case ADD_INTERN_GOAL:
      return {
        ...state,
        manageInternGoalLoading: true,
        manageInternGoalError: false,
      };
    case ADD_INTERN_GOAL_SUCCESS:
      let { internGoal } = action.internGoal;
      let { goalId } = internGoal;
      let { manageInternGoals } = state;
      let goalData = manageInternGoals.filter(
        (e) => e.internGoal["goalId"] !== goalId
      );
      goalData = [...goalData, action.internGoal];
      return {
        ...state,
        manageInternGoals: sortBy(goalData, ["id"]),
        manageInternGoalLoading: false,
        manageInternGoalError: false,
      };
    case ADD_INTERN_GOAL_ERROR:
      return { ...state, manageInternGoalError: true };

    case DELETE_INTERN_GOAL:
      return {
        ...state,
        manageInternGoalLoading: true,
        manageInternGoalError: false,
      };

    case DELETE_INTERN_GOAL_SUCCESS:
      let x = state.manageInternGoals.filter(
        (e) => action.internGoal !== e.internGoal["goalId"]
      );
      return {
        ...state,
        manageInternGoals: x,
        manageInternPlans: x,
        manageInternActions: x,
        manageInternGoalLoading: false,
        manageInternGoalError: false,
        message: action.message,
      };
    case DELETE_INTERN_GOAL_ERROR:
      return {
        ...state,
        manageInternGoalLoading: false,
        manageInternGoalError: true,
      };

    /****
     * For adding/updating the Intern Plan if needed
     *
     */

    case ADD_INTERN_PLAN:
      return {
        ...state,
        manageInternPlanLoading: true,
        manageInternPlanError: false,
      };
    case ADD_INTERN_PLAN_SUCCESS:
      let { internPlan } = action.internPlan;
      let { planId } = internPlan;
      let { manageInternPlans } = state;

      let plans = manageInternPlans.filter(
        (e) => e.internPlan["planId"] !== planId
      );
      plans = [...plans, action.internPlan];
      return {
        ...state,
        manageInternPlans: sortBy(plans, ["goalId", "level"]),
        manageInternPlanLoading: false,
        manageInternPlanError: false,
      };
    case ADD_INTERN_PLAN_ERROR:
      return { ...state, manageInternPlanLoading: true };

    case DELETE_INTERN_PLAN:
      return {
        ...state,
        manageInternPlanLoading: true,
        manageInternPlanError: false,
      };

    case DELETE_INTERN_PLAN_SUCCESS:
      let pls = state.manageInternPlans.filter(
        (e) => !action.internPlan.join("").includes(e.internPlan["planId"])
      );
      let acts = state.manageInternActions.filter(
        (e) => !action.internPlan.join("").includes(e.internAction["planId"])
      );

      return {
        ...state,
        manageInternPlans: pls,
        manageInternActions: acts,
        manageInternPlanLoading: false,
        manageInternPlanError: false,
        message: action.message,
      };
    case DELETE_INTERN_PLAN_ERROR:
      return {
        ...state,
        manageInternPlanLoading: false,
        manageInternPlanError: true,
      };

    //for Adding/updating the record for Actions
    case ADD_INTERN_ACTION:
      return {
        ...state,
        manageInternActionLoading: true,
        manageInternActionError: false,
      };
    case ADD_INTERN_ACTION_SUCCESS:
      let { actionId } = action.internAction;
      let { manageInternActions } = state;
      let actions = manageInternActions.filter((e) => e.actionId !== actionId);
      actions = [...actions, action.internAction];
      return {
        ...state,
        manageInternActions: sortBy(actions, ["planId", "seqNo"]),
        manageInternActionLoading: false,
        manageInternActionError: false,
      };
    case ADD_INTERN_ACTION_ERROR:
      return { ...state, manageInternActionError: true };

    case DELETE_INTERN_ACTION:
      return {
        ...state,
        manageInternActionLoading: true,
        manageInternActionError: false,
      };

    case DELETE_INTERN_ACTION_SUCCESS:
      let acs = state.manageInternActions.filter(
        (e) =>
          !action.internAction.join("").includes(e.internAction["actionId"])
      );

      return {
        ...state,
        manageInternActions: acs,
        manageInternActionLoading: false,
        manageInternActionError: false,
        message: action.message,
      };
    case DELETE_INTERN_ACTION_ERROR:
      return {
        ...state,
        manageInternActionLoading: false,
        manageInternActionError: true,
      };

    case UPDATE_INTERN_MENTOR_MINUTES:
      return {
        ...state,
        manageInternActionLoading: true,
        manageInternActionError: false,
      };

    case UPDATE_INTERN_MENTOR_MINUTES_SUCCESS:
      let { id } = action.manageInternMentor;
      let { manageInternMentors } = state;
      let data = manageInternMentors.filter((e) => e.id !== id);
      data = [...data, action.manageInternMentor];
      return {
        ...state,
        manageInternMentors: sortBy(data, ["internId"]),
        manageInternActionLoading: false,
        manageInternActionError: false,
      };
    case UPDATE_INTERN_MENTOR_MINUTES_ERROR:
      return { ...state, manageInternActionError: true };

    default:
      return state;
  }
};
