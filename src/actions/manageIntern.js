/***
 * type: Action(internPlan)
 * Operations : addInternPlan, updateInternPlan,getAllInternPlan, deleteInternPlan
 */

import {
  GET_ALL_MANAGE_INTERN_GOAL,
  GET_ALL_MANAGE_INTERN_GOAL_SUCCESS,
  GET_ALL_MANAGE_INTERN_GOAL_ERROR,
  GET_ALL_MANAGE_INTERN_PLAN,
  GET_ALL_MANAGE_INTERN_PLAN_SUCCESS,
  GET_ALL_MANAGE_INTERN_PLAN_ERROR,
  GET_ALL_MANAGE_INTERN_ACTION,
  GET_ALL_MANAGE_INTERN_ACTION_SUCCESS,
  GET_ALL_MANAGE_INTERN_ACTION_ERROR,
  GET_ALL_MANAGE_INTERN_MENTOR,
  GET_ALL_MANAGE_INTERN_MENTOR_SUCCESS,
  GET_ALL_MANAGE_INTERN_MENTOR_ERROR,
  UPDATE_INTERN_MENTOR_MINUTES,
  UPDATE_INTERN_MENTOR_MINUTES_SUCCESS,
  UPDATE_INTERN_MENTOR_MINUTES_ERROR,
  DELETE_INTERN_GOAL,
  DELETE_INTERN_GOAL_SUCCESS,
  DELETE_INTERN_GOAL_ERROR,
  DELETE_INTERN_PLAN,
  DELETE_INTERN_PLAN_SUCCESS,
  DELETE_INTERN_PLAN_ERROR,
  DELETE_INTERN_ACTION,
  DELETE_INTERN_ACTION_SUCCESS,
  DELETE_INTERN_ACTION_ERROR,
  SELECTED_INTERN_PLAN,
  SELECTED_INTERN_ID,
} from "./action";

//getInternPlan
export const manageInternGoal = (payload = {}) => ({
  type: GET_ALL_MANAGE_INTERN_GOAL,
  manageInternGoal: payload,
});

export const manageInternGoalSuccess = (payload = {}) => ({
  type: GET_ALL_MANAGE_INTERN_GOAL_SUCCESS,
  manageInternGoal: payload,
});

export const manageInternGoalError = (payload = {}) => ({
  type: GET_ALL_MANAGE_INTERN_GOAL_ERROR,
});

//getInternPlan
export const manageInternPlan = (payload = {}) => ({
  type: GET_ALL_MANAGE_INTERN_PLAN,
  manageInternPlan: payload,
});

export const manageInternPlanSuccess = (payload = {}) => ({
  type: GET_ALL_MANAGE_INTERN_PLAN_SUCCESS,
  manageInternPlan: payload,
});

export const manageInternPlanError = (payload = {}) => ({
  type: GET_ALL_MANAGE_INTERN_PLAN_ERROR,
});

//getInternPlan
export const manageInternAction = (payload = {}) => ({
  type: GET_ALL_MANAGE_INTERN_ACTION,
  manageInternAction: payload,
});

export const manageInternActionSuccess = (payload = {}) => ({
  type: GET_ALL_MANAGE_INTERN_ACTION_SUCCESS,
  manageInternAction: payload,
});

export const manageInternActionError = (payload = {}) => ({
  type: GET_ALL_MANAGE_INTERN_ACTION_ERROR,
});

//getInternPlan
export const manageInternMentor = (payload = {}) => ({
  type: GET_ALL_MANAGE_INTERN_MENTOR,
  manageInternMentor: payload,
});

export const manageInternMentorSuccess = (payload = {}) => ({
  type: GET_ALL_MANAGE_INTERN_MENTOR_SUCCESS,
  manageInternMentor: payload,
});

export const manageInternMentorError = (payload = {}) => ({
  type: GET_ALL_MANAGE_INTERN_MENTOR_ERROR,
});

export const selectedManageInternPlan = (payload = {}) => ({
  type: SELECTED_INTERN_PLAN,
  manageInternPlanId: payload,
});

export const selectedManageInternId = (payload = {}) => ({
  type: SELECTED_INTERN_ID,
  manageInternId: payload,
});

export const updateInternMentor = (payload = {}) => ({
  type: UPDATE_INTERN_MENTOR_MINUTES,
  manageInternMentor: payload,
});

export const updateInternMentorSuccess = (payload = {}) => ({
  type: UPDATE_INTERN_MENTOR_MINUTES_SUCCESS,
  manageInternMentor: payload,
});

export const updateInternMentorError = () => ({
  type: UPDATE_INTERN_MENTOR_MINUTES_ERROR,
});

//delete Intern Goal...
export const deleteInternGoal = ({ internGoalId, internId }) => ({
  type: DELETE_INTERN_GOAL,
  internGoalId,
  internId,
});

export const deleteInternGoalSuccess = (payload = {}) => ({
  type: DELETE_INTERN_GOAL_SUCCESS,
  internGoal: payload,
});

export const deleteInternGoalError = (payload = {}) => ({
  type: DELETE_INTERN_GOAL_ERROR,
});

//delete Intern Plan...
export const deleteInternPlan = ({ internPlanId, internId }) => ({
  type: DELETE_INTERN_PLAN,
  internPlanId,
  internId,
});

export const deleteInternPlanSuccess = (payload = {}) => ({
  type: DELETE_INTERN_PLAN_SUCCESS,
  internPlan: payload,
});

export const deleteInternPlanError = (payload = {}) => ({
  type: DELETE_INTERN_PLAN_ERROR,
});

//delete Intern Action...
export const deleteInternAction = ({ internActionId, internId }) => ({
  type: DELETE_INTERN_ACTION,
  internActionId,
  internId,
});

export const deleteInternActionSuccess = (payload = {}) => ({
  type: DELETE_INTERN_ACTION_SUCCESS,
  internAction: payload,
});

export const deleteInternActionError = (payload = {}) => ({
  type: DELETE_INTERN_ACTION_ERROR,
});
