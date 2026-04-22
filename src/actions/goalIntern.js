/***
 * type: Action(Goal)
 * Operations : addGoal, updateGoal,getAllGoal, deleteGoal
 */

import {
  ADD_INTERN_GOAL,
  ADD_INTERN_GOAL_SUCCESS,
  ADD_INTERN_GOAL_ERROR,
  GET_ALL_INTERN_GOAL,
  GET_ALL_INTERN_GOAL_SUCCESS,
  GET_ALL_INTERN_GOAL_ERROR,
  SELECTED_INTERN_GOAL,
} from "./action";

//create Goal
export const addInternGoal = (payload = {}) => ({
  type: ADD_INTERN_GOAL,
  internGoal: payload,
});

export const addInternGoalSuccess = (payload = {}) => ({
  type: ADD_INTERN_GOAL_SUCCESS,
  internGoal: payload,
});

export const addInternGoalError = () => ({
  type: ADD_INTERN_GOAL_ERROR,
});

export const addingInternGoal = {
  addInternGoal,
  addInternGoalSuccess,
  addInternGoalError,
};

//getGoal
export const getAllInternGoal = (payload = {}) => ({
  type: GET_ALL_INTERN_GOAL,
  internGoal: payload,
});

export const getAllInternGoalSuccess = (payload = {}) => ({
  type: GET_ALL_INTERN_GOAL_SUCCESS,
  internGoal: payload,
});

export const getAllInternGoalError = (payload = {}) => ({
  type: GET_ALL_INTERN_GOAL_ERROR,
  internGoal: payload,
});

export const gettingInternGoal = {
  getAllInternGoal,
  getAllInternGoalSuccess,
  getAllInternGoalError,
};

export const selectedInternGoal = (payload = {}) => ({
  type: SELECTED_INTERN_GOAL,
  internGoalId: payload,
});

//update Goal
// export const updateGoal = (Goalid, payload = {}) => ({
//   type: UPDATE_Goal,
//   Goalid,
//   internGoal: payload,
// });

// export const updateGoalSuccess = (Goalid, payload = {}) => ({
//   type: UPDATE_Goal_SUCCESS,
//   Goalid,
//   internGoal: payload,
// });

// export const updateGoalError = (Goalid, payload = {}) => ({
//   type: UPDATE_Goal_ERROR,
//   Goalid,
//   internGoal: payload,
// });

// export const updatingGoal = {
//   updateGoal,
//   updateGoalSuccess,
//   updateGoalError,
// };

// //delete Goal
// export const deleteGoal = (Goalid = {}) => ({
//   type: DELETE_Goal,
//   Goalid,
// });

// export const deleteGoalSuccess = (Goalid, payload = {}) => ({
//   type: DELETE_Goal_SUCCESS,
//   Goalid,
//   internGoal: payload,
// });

// export const deleteGoalError = (Goalid, payload = {}) => ({
//   type: DELETE_Goal_ERROR,
// });

// export const deletingGoal = {
//   deleteGoal,
//   deleteGoalSuccess,
//   deleteGoalError,
// };
