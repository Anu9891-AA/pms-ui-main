import {
  ADD_GOAL,
  ADD_GOAL_SUCCESS,
  ADD_GOAL_ERROR,
  GET_ALL_GOAL,
  GET_ALL_GOAL_SUCCESS,
  GET_ALL_GOAL_ERROR,
  SELECTED_GOAL,
  DELETE_GOAL,
  DELETE_GOAL_SUCCESS,
  DELETE_GOAL_ERROR,
} from "../actions/action";
import { sortBy } from "lodash";

/***
 * default user information
 */
const goal = {
  id: "",
  goalName: "",
  shortDescription: "",
  longDescription: "",
  minDuration: "",
  maxDuration: "",
  goalStatus: false,
  createdDate: "",
  updatedDate: "",
};

const initialStateValue = {
  goalLoading: false,
  goalError: false,
  selectedGoal: -1,
  goals: [],
};

export const goalReducer = (state = initialStateValue, action) => {
  // console.log("action from goal Reducer...", action);
  switch (action.type) {
    case GET_ALL_GOAL:
      return { ...state, goalLoading: true, goalError: false };
    case GET_ALL_GOAL_SUCCESS:
      return {
        ...state,
        goals: sortBy(action.goal, ["id"]),
        goalLoading: false,
        goalError: false,
      };
    case GET_ALL_GOAL_ERROR:
      return { ...state, goalError: true };

    case ADD_GOAL:
      return { ...state, goalLoading: true, goalError: false };
    case ADD_GOAL_SUCCESS:
      let { id } = action.goal;
      let data = state.goals.filter((e) => e.id !== id);
      data = [...data, action.goal];
      return {
        ...state,
        goals: sortBy(data, ["id"]),
        goalLoading: false,
        goalError: false,
      };
    case ADD_GOAL_ERROR:
      return { ...state, goalError: true };

    case DELETE_GOAL:
      return { ...state, goalLoading: true, goalError: false };

    case DELETE_GOAL_SUCCESS:
      let x = state.goals.filter((e) => !action.goalId.join("").includes(e.id));
      return {
        ...state,
        goals: x,
        goalLoading: false,
        goalError: true,
        message: action.message,
      };
    case DELETE_GOAL_ERROR:
      return { ...state, goalLoading: false, goalError: true };

    case SELECTED_GOAL:
      return {
        ...state,
        selectedGoal: action.goalId,
        goalLoading: false,
        goalError: false,
      };

    default:
      return state;
  }
};
