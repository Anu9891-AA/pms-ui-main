import {
  ADD_MENTOR_MINUTES,
  ADD_MENTOR_MINUTES_SUCCESS,
  ADD_MENTOR_MINUTES_ERROR,
  GET_ALL_MENTOR_MINUTES,
  GET_ALL_MENTOR_MINUTES_SUCCESS,
  GET_ALL_MENTOR_MINUTES_ERROR,
  GET_ALL_MENTOR_MINUTES_BY_INTERN,
  DELETE_INTERN_MENTOR,
  DELETE_INTERN_MENTOR_SUCCESS,
  DELETE_INTERN_MENTOR_ERROR,
} from "../actions/action";

import { sortBy } from "lodash";

/***
 * default mentor Minutes information...
 */
const mmins = {
  meeting_id: "",
  internId: "",
  description: "",
  totalHours: "",
  totalDuration: "",
  createdby: "",
  updatedby: "",
  createdDate: "",
  updatedDate: "",
};

const initialStateValue = {
  mentorLoading: false,
  mentorError: false,
  mentors: [],
};

export const mentorReducer = (state = initialStateValue, action) => {
  // console.log("action from mentor REducer...", action);
  switch (action.type) {
    case GET_ALL_MENTOR_MINUTES:
      return { ...state, mentorLoading: true, mentorError: false };
    case GET_ALL_MENTOR_MINUTES_SUCCESS:
      return {
        ...state,
        mentors: sortBy(action.mentor, ["id"]),
        mentorLoading: false,
        mentorError: false,
      };
    case GET_ALL_MENTOR_MINUTES_ERROR:
      return { ...state, mentorError: true };

    case ADD_MENTOR_MINUTES:
      return { ...state, mentorLoading: true, mentorError: false };
    case ADD_MENTOR_MINUTES_SUCCESS:
      let { id } = action.mentor;
      let data = state.mentors.filter((e) => e.id !== id);
      data = [...data, action.mentor];
      return {
        ...state,
        mentors: sortBy(data, ["id"]),
        mentorLoading: false,
        mentorError: false,
      };
    case ADD_MENTOR_MINUTES_ERROR:
      return { ...state, mentorError: true };

    case DELETE_INTERN_MENTOR:
      return { ...state, mentorLoading: true, mentorError: false };

    case DELETE_INTERN_MENTOR_SUCCESS:
      let x = state.mentors.filter((e) => !action.id.join("").includes(e.id));
      return {
        ...state,
        mentors: x,
        mentorLoading: false,
        mentorError: true,
        message: action.message,
      };
    case DELETE_INTERN_MENTOR_ERROR:
      return { ...state, mentorLoading: false, mentorError: true };

    default:
      return state;
  }
};
