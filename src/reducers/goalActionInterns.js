import {
  GET_ALL_INTERN_ACTION,
  GET_ALL_INTERN_ACTION_SUCCESS,
  GET_ALL_INTERN_ACTION_ERROR,
} from "../actions/action";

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
  internActionLoading: false,
  internActionError: false,
  internActions: [],
};

export const internActionReducer = (state = initialStateValue, action) => {
  // console.log("action from goalAction REducer...", action);
  switch (action.type) {
    case GET_ALL_INTERN_ACTION:
      return { ...state, internActionLoading: true, internActionError: false };
    case GET_ALL_INTERN_ACTION_SUCCESS:
      return {
        ...state,
        internActions: action.internAction,
        internActionLoading: false,
        internActionError: false,
      };
    case GET_ALL_INTERN_ACTION_ERROR:
      return { ...state, internActionError: true };
    default:
      return state;
  }
};
