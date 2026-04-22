/***
 * type: Action(internPlan)
 * Operations : addInternPlan, updateInternPlan,getAllInternPlan, deleteInternPlan
 */

import {
  ADD_INTERN_PLAN,
  ADD_INTERN_PLAN_SUCCESS,
  ADD_INTERN_PLAN_ERROR,
  GET_ALL_INTERN_PLAN,
  GET_ALL_INTERN_PLAN_SUCCESS,
  GET_ALL_INTERN_PLAN_ERROR,
} from "./action";

//create internPlan
export const addInternPlan = (payload = {}) => ({
  type: ADD_INTERN_PLAN,
  internPlan: payload,
});

export const addInternPlanSuccess = (payload = {}) => ({
  type: ADD_INTERN_PLAN_SUCCESS,
  internPlan: payload,
});

export const addInternPlanError = () => ({
  type: ADD_INTERN_PLAN_ERROR,
});

export const addingInternPlan = {
  addInternPlan,
  addInternPlanSuccess,
  addInternPlanError,
};

//getInternPlan
export const getInternPlan = (payload = {}) => ({
  type: GET_ALL_INTERN_PLAN,
  internPlan: payload,
});

export const getInternPlanSuccess = (payload = {}) => ({
  type: GET_ALL_INTERN_PLAN_SUCCESS,
  internPlan: payload,
});

export const getInternPlanError = (payload = {}) => ({
  type: GET_ALL_INTERN_PLAN_ERROR,
});

export const gettingInternPlan = {
  getInternPlan,
  getInternPlanSuccess,
  getInternPlanError,
};

// //update internPlan
// export const updateInternPlan = (InternPlanid, payload = {}) => ({
//   type: UPDATE_InternPlan,
//   InternPlanid,
//   internPlan: payload,
// });

// export const updateInternPlanSuccess = (InternPlanid, payload = {}) => ({
//   type: UPDATE_InternPlan_SUCCESS,
//   InternPlanid,
//   internPlan: payload,
// });

// export const updateInternPlanError = (InternPlanid, payload = {}) => ({
//   type: UPDATE_InternPlan_ERROR,
//   InternPlanid,
//   internPlan: payload,
// });

// export const updatingInternPlan = {
//   updateInternPlan,
//   updateInternPlanSuccess,
//   updateInternPlanError,
// };

// //delete internPlan
// export const deleteInternPlan = (InternPlanid = {}) => ({
//   type: DELETE_InternPlan,
//   InternPlanid,
// });

// export const deleteInternPlanSuccess = (InternPlanid, payload = {}) => ({
//   type: DELETE_InternPlan_SUCCESS,
//   InternPlanid,
//   internPlan: payload,
// });

// export const deleteInternPlanError = (InternPlanid, payload = {}) => ({
//   type: DELETE_InternPlan_ERROR,
// });

// export const deletingInternPlan = {
//   deleteInternPlan,
//   deleteInternPlanSuccess,
//   deleteInternPlanError,
// };
