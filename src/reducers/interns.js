import {
  ADD_INTERN,
  ADD_INTERN_SUCCESS,
  ADD_INTERN_ERROR,
  GET_ALL_INTERN,
  GET_ALL_INTERN_SUCCESS,
  GET_ALL_INTERN_ERROR,
  DELETE_INTERN,
  DELETE_INTERN_SUCCESS,
  DELETE_INTERN_ERROR,
} from "../actions/action";
import { sortBy } from "lodash";

/***
 * default user information
 */
const intern = {
  id: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  role: "",
  address: "",
  city: "",
  state: "",
  country: "",
  startDate: "",
  endDate: "",
  carrierGoal: "",
  mentorName: "",
  techSupervisor: "",
  techSupport: "",
  internStatus: "",
  createdBy: "",
  updatedBy: "",
};

const initialStateValue = {
  intLoading: false,
  intError: false,
  interns: [],
};

export const internReducer = (state = initialStateValue, action) => {
  // console.log("action from intern Reducer...", action);
  switch (action.type) {
    case GET_ALL_INTERN:
      return { ...state, intLoading: true, intError: false };
    case GET_ALL_INTERN_SUCCESS:
      return {
        ...state,
        interns: sortBy(action.intern, ["firstName"]),
        intLoading: false,
        intError: false,
      };
    case GET_ALL_INTERN_ERROR:
      return { ...state, intError: true };

    case ADD_INTERN:
      return { ...state, intLoading: true, intError: false };
    case ADD_INTERN_SUCCESS:
      let { id } = action.intern;
      let data = state.interns.filter((e) => e.id !== id);
      data = [...data, action.intern];
      return {
        ...state,
        interns: sortBy(data, ["firstName"]),
        intLoading: false,
        intError: false,
      };
    case ADD_INTERN_ERROR:
      return { ...state, intError: true };

    case DELETE_INTERN:
      return { ...state, intLoading: true, intError: false };

    case DELETE_INTERN_SUCCESS:
      let x = state.interns.filter(
        (e) => !action.internId.join("").includes(e.id)
      );
      return {
        ...state,
        interns: x,
        intLoading: false,
        intError: true,
        message: action.message,
      };
    case DELETE_INTERN_ERROR:
      return { ...state, intLoading: false, intError: true };

    default:
      return state;
  }
};
