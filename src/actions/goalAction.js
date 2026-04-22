/***
 * type: Action(activity)
 * Operations : addActivity, updateActivity,getAllActivity, deleteActivity
 */

import {
  ADD_ACTION,
  ADD_ACTION_SUCCESS,
  ADD_ACTION_ERROR,
  GET_ALL_ACTION,
  GET_ALL_ACTION_SUCCESS,
  GET_ALL_ACTION_ERROR,
  DELETE_ACTION,
  DELETE_ACTION_SUCCESS,
  DELETE_ACTION_ERROR,
  UPDATE_ACTION_MESSAGE,
} from "./action";

//create activity
export const addAction = (payload = {}) => ({
  type: ADD_ACTION,
  goalAction: payload,
});

export const addActionSuccess = (payload = {}) => ({
  type: ADD_ACTION_SUCCESS,
  goalAction: payload,
});

export const addActionError = (payload = {}) => ({
  type: ADD_ACTION_ERROR,
  message: payload,
});

export const addingAction = {
  addAction,
  addActionSuccess,
  addActionError,
};

//getActivity
export const getAllAction = (payload = {}) => ({
  type: GET_ALL_ACTION,
  goalAction: payload,
});

export const getAllActionSuccess = (payload = {}) => ({
  type: GET_ALL_ACTION_SUCCESS,
  goalAction: payload,
});

export const getAllActionError = (payload = {}) => ({
  type: GET_ALL_ACTION_ERROR,
});

export const gettingAllAction = {
  getAllAction,
  getAllActionSuccess,
  getAllActionError,
};

export const deleteAction = ({ goalActionId } = {}) => ({
  type: DELETE_ACTION,
  goalActionId,
});

export const deleteActionSuccess = (payload = {}) => ({
  type: DELETE_ACTION_SUCCESS,
  goalActionId: payload,
});
export const deleteActionError = (payload = {}) => ({
  type: DELETE_ACTION_ERROR,
  goalAction: payload,
});

//update Action Message...
export const updateActionMessage = () => ({
  type: UPDATE_ACTION_MESSAGE,
  message: "",
});
