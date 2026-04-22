/***
 * type: Action(tracking)
 * Operations : addTracking, updateTracking,getAllTracking, deleteTracking
 */

import {
  ADD_INTERN_TRACKING,
  ADD_INTERN_TRACKING_SUCCESS,
  ADD_INTERN_TRACKING_ERROR,
  GET_ALL_INTERN_TRACKING,
  GET_ALL_INTERN_TRACKING_SUCCESS,
  GET_ALL_INTERN_TRACKING_ERROR,
} from "./action";

//create tracking
export const addTracking = (payload = {}) => ({
  type: ADD_INTERN_TRACKING,
  tracking: payload,
});

export const addTrackingSuccess = (payload = {}) => ({
  type: ADD_INTERN_TRACKING_SUCCESS,
  tracking: payload,
});

export const addTrackingError = () => ({
  type: ADD_INTERN_TRACKING_ERROR,
});

export const addingTracking = {
  addTracking,
  addTrackingSuccess,
  addTrackingError,
};

//getTracking
export const getInternTracking = (payload = {}) => ({
  type: GET_ALL_INTERN_TRACKING,
  tracking: payload,
});

export const getInternTrackingSuccess = (payload = {}) => ({
  type: GET_ALL_INTERN_TRACKING_SUCCESS,
  tracking: payload,
});

export const getInternTrackingError = (payload = {}) => ({
  type: GET_ALL_INTERN_TRACKING_ERROR,
});

export const gettingTracking = {
  getInternTracking,
  getInternTrackingSuccess,
  getInternTrackingError,
};

//update tracking
export const updateTracking = (Trackingid, payload = {}) => ({
  type: UPDATE_Tracking,
  Trackingid,
  tracking: payload,
});

export const updateTrackingSuccess = (Trackingid, payload = {}) => ({
  type: UPDATE_Tracking_SUCCESS,
  Trackingid,
  tracking: payload,
});

export const updateTrackingError = (Trackingid, payload = {}) => ({
  type: UPDATE_Tracking_ERROR,
  Trackingid,
  tracking: payload,
});

export const updatingTracking = {
  updateTracking,
  updateTrackingSuccess,
  updateTrackingError,
};

//delete tracking
export const deleteTracking = (Trackingid = {}) => ({
  type: DELETE_Tracking,
  Trackingid,
});

export const deleteTrackingSuccess = (Trackingid, payload = {}) => ({
  type: DELETE_Tracking_SUCCESS,
  Trackingid,
  tracking: payload,
});

export const deleteTrackingError = (Trackingid, payload = {}) => ({
  type: DELETE_Tracking_ERROR,
});

export const deletingTracking = {
  deleteTracking,
  deleteTrackingSuccess,
  deleteTrackingError,
};
