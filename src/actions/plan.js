/***
 * type: Action(Plan)
 * Operations : addPlan, updatePlan,getAllPlan, deletePlan
 */

import {
  ADD_PLAN,
  ADD_PLAN_SUCCESS,
  ADD_PLAN_ERROR,
  GET_ALL_PLAN,
  GET_ALL_PLAN_SUCCESS,
  GET_ALL_PLAN_ERROR,
  SELECTED_PLAN,
  DELETE_PLAN,
  DELETE_PLAN_SUCCESS,
  DELETE_PLAN_ERROR,
  UPDATE_PLAN_MESSAGE,
} from "./action";

//create Plan
export const addPlan = (payload = {}) => ({
  type: ADD_PLAN,
  plan: payload,
});

export const addPlanSuccess = (payload = {}) => ({
  type: ADD_PLAN_SUCCESS,
  plan: payload,
});

export const addPlanError = (payload = {}) => ({
  type: ADD_PLAN_ERROR,
  message: payload,
});

export const addingPlan = {
  addPlan,
  addPlanSuccess,
  addPlanError,
};

//getPlan
export const getAllPlan = (payload = {}) => ({
  type: GET_ALL_PLAN,
  plan: payload,
});

export const getAllPlanSuccess = (payload = {}) => ({
  type: GET_ALL_PLAN_SUCCESS,
  plan: payload,
});

export const getAllPlanError = (payload = {}) => ({
  type: GET_ALL_PLAN_ERROR,
});

export const gettingPlan = {
  getAllPlan,
  getAllPlanSuccess,
  getAllPlanError,
};

export const selectedPlan = (payload = {}) => ({
  type: SELECTED_PLAN,
  planId: payload,
});

//delete Plan
export const deletePlan = ({ planId }) => ({
  type: DELETE_PLAN,
  planId,
});

export const deletePlanSuccess = (payload = {}) => ({
  type: DELETE_PLAN_SUCCESS,
  planId: payload,
});

export const deletePlanError = (payload = {}) => ({
  type: DELETE_PLAN_ERROR,
});

//update Plan Message...
export const updatePlanMessage = () => ({
  type: UPDATE_PLAN_MESSAGE,
  message: "",
});
