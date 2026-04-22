import {
  ADD_REMAINDER,
  ADD_REMAINDER_SUCCESS,
  ADD_REMAINDER_ERROR,
  GET_ALL_REMAINDER,
  GET_ALL_REMAINDER_SUCCESS,
  GET_ALL_REMAINDER_ERROR,
} from "../actions/action";

/***
 * default user information
 */
const remainder = {
  id: "",
  shortDescription: "",
  longDescription: "",
  email: "",
  deadline: "",
  status: "false",
  createdBy: "",
  updatedBy: "",
  createdDate: "",
  updatedDate: "",
};

const initialStateValue = {
  remainderLoading: false,
  remainderError: false,
  remainders: [],
};

export const remainderReducer = (state = initialStateValue, action) => {
  // console.log("action from remainder Reducer...", action);
  switch (action.type) {
    case GET_ALL_REMAINDER:
      return { ...state, remainderLoading: true, remainderError: false };
    case GET_ALL_REMAINDER_SUCCESS:
      return {
        ...state,
        remainders: action.remainder,
        remainderLoading: false,
        remainderError: false,
      };
    case GET_ALL_REMAINDER_ERROR:
      return { ...state, remainderError: true };

    case ADD_REMAINDER:
      return { ...state, remainderLoading: true, remainderError: false };
    case ADD_REMAINDER_SUCCESS:
      let { id } = action.remainder;
      let data = state.remainders.filter((e) => e.id !== id);
      data = [...data, action.remainder];
      return {
        ...state,
        remainders: data,
        remainderLoading: false,
        remainderError: false,
      };
    case ADD_REMAINDER_ERROR:
      return { ...state, remainderError: true };

    default:
      return state;
  }
};
