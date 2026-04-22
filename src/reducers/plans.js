import {
  ADD_PLAN,
  ADD_PLAN_SUCCESS,
  ADD_PLAN_ERROR,
  GET_ALL_PLAN,
  GET_ALL_PLAN_SUCCESS,
  GET_ALL_PLAN_ERROR,
  SELECTED_PLAN,
  DELETE_PLAN,
  DELETE_PLAN_SUCCESS,
  DELETE_PLAN_ERROR,
  UPDATE_PLAN_MESSAGE,
} from "../actions/action";
import { sortBy } from "lodash";

/***
 * default  Action is nothing but an planning in web page...
 */
const plan = {
  id: "",
  name: "",
  goalId: "",
  level: "",
  scope: "",
  shortDescription: "",
  longDescription: "",
  status: "",
  createdDate: "",
  updatedDate: "",
};

const initialStateValue = {
  planLoading: false,
  planError: false,
  message: "",
  plans: [],
  selectedPlan: -1,
};

export const planReducer = (state = initialStateValue, action) => {
  // console.log("action from plan Reducer...", action);
  switch (action.type) {
    case GET_ALL_PLAN:
      return { ...state, planLoading: true, planError: false };
    case GET_ALL_PLAN_SUCCESS:
      return {
        ...state,
        plans: sortBy(action.plan, ["goalId", "level"]),
        planLoading: false,
        planError: false,
      };
    case GET_ALL_PLAN_ERROR:
      return { ...state, planError: true };

    case ADD_PLAN:
      return { ...state, planLoading: true, planError: false };
    case ADD_PLAN_SUCCESS:
      let { id } = action.plan;
      let data = state.plans.filter((e) => e.id !== id);
      data = [...data, action.plan];
      return {
        ...state,
        plans: sortBy(data, ["goalId", "level"]),
        planLoading: false,
        planError: false,
      };
    case ADD_PLAN_ERROR:
      return {
        ...state,
        planLoading: false,
        planError: true,
        message: action.message.includes("ConstraintViolationException")
          ? "Please make sure Plan Level is unique for selected Goal"
          : action.message,
      };

    case DELETE_PLAN:
      return { ...state, planLoading: true, planError: false };

    case DELETE_PLAN_SUCCESS:
      let x = state.plans.filter((e) => !action.planId.join("").includes(e.id));
      return {
        ...state,
        plans: x,
        planLoading: false,
        planError: true,
        message: action.message,
      };
    case DELETE_PLAN_ERROR:
      return { ...state, planLoading: false, planError: true };

    case SELECTED_PLAN:
      return {
        ...state,
        selectedPlan: action.planId,
        planLoading: false,
        planError: false,
      };

    case UPDATE_PLAN_MESSAGE:
      return {
        ...state,
        message: action.message,
      };

    default:
      return state;
  }
};
