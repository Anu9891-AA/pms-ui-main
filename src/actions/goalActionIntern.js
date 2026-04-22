/***
 * type: Action(activity)
 * Operations : addActivity, updateActivity,getAllActivity, deleteActivity
 */

import {
  ADD_INTERN_ACTION,
  ADD_INTERN_ACTION_SUCCESS,
  ADD_INTERN_ACTION_ERROR,
  GET_ALL_INTERN_ACTION,
  GET_ALL_INTERN_ACTION_SUCCESS,
  GET_ALL_INTERN_ACTION_ERROR,
} from "./action";

//create activity
export const addInternAction = (payload = {}) => ({
  type: ADD_INTERN_ACTION,
  internAction: payload,
});

export const addInternActionSuccess = (payload = {}) => ({
  type: ADD_INTERN_ACTION_SUCCESS,
  internAction: payload,
});

export const addInternActionError = () => ({
  type: ADD_INTERN_ACTION_ERROR,
});

export const addingInternAction = {
  addInternAction,
  addInternActionSuccess,
  addInternActionError,
};

//getActivity
export const getAllInternAction = (payload = {}) => ({
  type: GET_ALL_INTERN_ACTION,
  internAction: payload,
});

export const getAllInternActionSuccess = (payload = {}) => ({
  type: GET_ALL_INTERN_ACTION_SUCCESS,
  internAction: payload,
});

export const getAllInternActionError = (payload = {}) => ({
  type: GET_ALL_INTERN_ACTION_ERROR,
});

export const gettingAllInternAction = {
  getAllInternAction,
  getAllInternActionSuccess,
  getAllInternActionError,
};

// //update activity
// export const updateActivity = (Activityid, payload = {}) => ({
//   type: UPDATE_Activity,
//   Activityid,
//   activity: payload,
// });

// export const updateActivitySuccess = (Activityid, payload = {}) => ({
//   type: UPDATE_Activity_SUCCESS,
//   Activityid,
//   activity: payload,
// });

// export const updateActivityError = (Activityid, payload = {}) => ({
//   type: UPDATE_Activity_ERROR,
//   Activityid,
//   activity: payload,
// });

// export const updatingActivity = {
//   updateActivity,
//   updateActivitySuccess,
//   updateActivityError,
// };

// //delete activity
// export const deleteActivity = (Activityid = {}) => ({
//   type: DELETE_Activity,
//   Activityid,
// });

// export const deleteActivitySuccess = (Activityid, payload = {}) => ({
//   type: DELETE_Activity_SUCCESS,
//   Activityid,
//   activity: payload,
// });

// export const deleteActivityError = (Activityid, payload = {}) => ({
//   type: DELETE_Activity_ERROR,
// });

// export const deletingActivity = {
//   deleteActivity,
//   deleteActivitySuccess,
//   deleteActivityError,
// };
