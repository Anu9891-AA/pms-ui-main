import {
  ADD_INTERN_TRACKING,
  ADD_INTERN_TRACKING_SUCCESS,
  ADD_INTERN_TRACKING_ERROR,
  GET_ALL_INTERN_TRACKING,
  GET_ALL_INTERN_TRACKING_SUCCESS,
  GET_ALL_INTERN_TRACKING_ERROR,
} from "../actions/action";

/***
 * default Intern Action is nothing but an track in web page...
 */
const internActivity = {
  internName: "",
  prgmName: "",
  careerGoal: "",
  deadlineDate: "",
  mentorName: "",
  status: "",
  techSupervisor: "",
  trackingCreationDate: "",
  trackingUpdatedDate: "",
};

const initialStateValue = {
  trackLoading: false,
  trackError: false,
  tracking: [],
};

export const trackingReducer = (state = initialStateValue, action) => {
  // console.log("action from track REducer...", action);
  switch (action.type) {
    case GET_ALL_INTERN_TRACKING:
      return { ...state, trackLoading: true, trackError: false };
    case GET_ALL_INTERN_TRACKING_SUCCESS:
      return {
        ...state,
        tracking: action.track.data,
        trackLoading: false,
        trackError: false,
      };
    case GET_ALL_INTERN_TRACKING_ERROR:
      return { ...state, trackError: true };

    case ADD_INTERN_TRACKING:
      return { ...state, trackLoading: true, trackError: false };
    case ADD_INTERN_TRACKING_SUCCESS:
      return {
        ...state,
        tracking: [...state.tracking, action.track],
        trackLoading: false,
        trackError: false,
      };
    case ADD_INTERN_TRACKING_ERROR:
      return { ...state, trackError: true };

    default:
      return state;
  }
};
