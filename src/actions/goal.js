/***
 * type: Action(Goal)
 * Operations : addGoal, updateGoal,getAllGoal, deleteGoal
 */

import {
  ADD_GOAL,
  ADD_GOAL_SUCCESS,
  ADD_GOAL_ERROR,
  GET_ALL_GOAL,
  GET_ALL_GOAL_SUCCESS,
  GET_ALL_GOAL_ERROR,
  DELETE_GOAL,
  DELETE_GOAL_SUCCESS,
  DELETE_GOAL_ERROR,
  SELECTED_GOAL,
} from "./action";

//create Goal
export const addGoal = (payload = {}) => ({
  type: ADD_GOAL,
  goal: payload,
});

export const addGoalSuccess = (payload = {}) => ({
  type: ADD_GOAL_SUCCESS,
  goal: payload,
});

export const addGoalError = () => ({
  type: ADD_GOAL_ERROR,
});

export const addingGoal = {
  addGoal,
  addGoalSuccess,
  addGoalError,
};

//getGoal
export const getAllGoal = (payload = {}) => ({
  type: GET_ALL_GOAL,
  goal: payload,
});

export const getAllGoalSuccess = (payload = {}) => ({
  type: GET_ALL_GOAL_SUCCESS,
  goal: payload,
});

export const getAllGoalError = (payload = {}) => ({
  type: GET_ALL_GOAL_ERROR,
  goal: payload,
});

export const gettingGoal = {
  getAllGoal,
  getAllGoalSuccess,
  getAllGoalError,
};

export const selectedGoal = (payload = {}) => ({
  type: SELECTED_GOAL,
  goalId: payload,
});

//delete Goal
export const deleteGoal = ({ goalId }) => ({
  type: DELETE_GOAL,
  goalId,
});

export const deleteGoalSuccess = (payload = {}) => ({
  type: DELETE_GOAL_SUCCESS,
  goalId: payload,
});

export const deleteGoalError = (payload = {}) => ({
  type: DELETE_GOAL_ERROR,
});
