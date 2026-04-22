import {
  ADD_ACTION,
  ADD_ACTION_SUCCESS,
  ADD_ACTION_ERROR,
  GET_ALL_ACTION,
  GET_ALL_ACTION_SUCCESS,
  GET_ALL_ACTION_ERROR,
  DELETE_ACTION,
  DELETE_ACTION_SUCCESS,
  DELETE_ACTION_ERROR,
  UPDATE_ACTION_MESSAGE,
} from "../actions/action";
import { sortBy } from "lodash";

/***
 * default Intern Action is nothing but an goalAction in web page...
 */
const goalAction = {
  id: "",
  name: "",
  type: "",
  seqNo: "",
  status: "",
  planId: "",
  shortDescription: "",
  longDescription: "",
  createdDate: "",
  updatedDate: "",
};

const initialStateValue = {
  goalActionLoading: false,
  goalActionError: false,
  goalActions: [],
};

export const goalActionReducer = (state = initialStateValue, action) => {
  // console.log("action from goalAction REducer...", action);
  switch (action.type) {
    case GET_ALL_ACTION:
      return { ...state, goalActionLoading: true, goalActionError: false };
    case GET_ALL_ACTION_SUCCESS:
      return {
        ...state,
        goalActions: sortBy(action.goalAction, ["planId", "seqNo"]),
        goalActionLoading: false,
        goalActionError: false,
      };
    case GET_ALL_ACTION_ERROR:
      return { ...state, goalActionError: true };

    case ADD_ACTION:
      return { ...state, goalActionLoading: true, goalActionError: false };
    case ADD_ACTION_SUCCESS:
      let { id } = action.goalAction;
      let data = state.goalActions.filter((e) => e.id !== id);
      data = [...data, action.goalAction];
      return {
        ...state,
        goalActions: sortBy(data, ["planId", "seqNo"]),
        goalActionLoading: false,
        goalActionError: false,
      };
    case ADD_ACTION_ERROR:
      return {
        ...state,
        goalActionLoading: false,
        goalActionError: true,
        message: action.message.includes("ConstraintViolationException")
          ? "Please make sure Sequence no is Unique for selected Plan..."
          : action.message,
      };

    case DELETE_ACTION:
      return { ...state, goalActionLoading: true, goalActionError: false };

    case DELETE_ACTION_SUCCESS:
      let x = state.goalActions.filter(
        (e) => !action.goalActionId.join("").includes(e.id)
      );
      return {
        ...state,
        goalActions: x,
        goalActionLoading: false,
        goalActionError: true,
        message: action.message,
      };
    case DELETE_ACTION_ERROR:
      return { ...state, goalActionLoading: false, goalActionError: true };

    case UPDATE_ACTION_MESSAGE:
      return {
        ...state,
        message: action.message,
      };

    default:
      return state;
  }
};
