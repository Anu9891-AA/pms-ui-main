import {
  GET_ALL_INTERN_GOAL,
  GET_ALL_INTERN_GOAL_SUCCESS,
  GET_ALL_INTERN_GOAL_ERROR,
} from "../actions/action";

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
  internGoalstatus: false,
  createdDate: "",
  updatedDate: "",
};

const initialStateValue = {
  internGoalLoading: false,
  internGoalError: false,
  internGoals: [],
};

export const internGoalReducer = (state = initialStateValue, action) => {
  // console.log("action from goal Reducer...", action);
  switch (action.type) {
    case GET_ALL_INTERN_GOAL:
      return { ...state, internGoalLoading: true, internGoalError: false };
    case GET_ALL_INTERN_GOAL_SUCCESS:
      return {
        ...state,
        internGoals: action.internGoal,
        internGoalLoading: false,
        internGoalError: false,
      };
    case GET_ALL_INTERN_GOAL_ERROR:
      return { ...state, internGoalError: true };

    default:
      return state;
  }
};
