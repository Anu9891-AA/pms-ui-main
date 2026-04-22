/***
 * type: Action(INTERN)
 * Operations : addIntern, updateINTERN,getAllIntern, deleteIntern
 */

import {
  ADD_INTERN,
  ADD_INTERN_SUCCESS,
  ADD_INTERN_ERROR,
  GET_ALL_INTERN,
  GET_ALL_INTERN_SUCCESS,
  GET_ALL_INTERN_ERROR,
  UPDATE_INTERN,
  UPDATE_INTERN_SUCCESS,
  UPDATE_INTERN_ERROR,
  DELETE_INTERN,
  DELETE_INTERN_SUCCESS,
  DELETE_INTERN_ERROR,
} from "./action";

//create intern
export const addIntern = (payload = {}) => ({
  type: ADD_INTERN,
  intern: payload,
});

export const addInternSuccess = (payload = {}) => ({
  type: ADD_INTERN_SUCCESS,
  intern: payload,
});

export const addInternError = () => ({
  type: ADD_INTERN_ERROR,
});

export const addingIntern = {
  addIntern,
  addInternSuccess,
  addInternError,
};

//getIntern
export const getAllIntern = (payload = {}) => ({
  type: GET_ALL_INTERN,
  intern: payload,
});

export const getAllInternSuccess = (payload = {}) => ({
  type: GET_ALL_INTERN_SUCCESS,
  intern: payload,
});

export const getAllInternError = () => ({
  type: GET_ALL_INTERN_ERROR,
});

export const gettingIntern = {
  getAllIntern,
  getAllInternSuccess,
  getAllInternError,
};

//update intern
export const updateIntern = (internid, payload = {}) => ({
  type: UPDATE_INTERN,
  internid,
  intern: payload,
});

export const updateInternSuccess = (internid, payload = {}) => ({
  type: UPDATE_INTERN_SUCCESS,
  internid,
  intern: payload,
});

export const updateInternError = (internid, payload = {}) => ({
  type: UPDATE_INTERN_ERROR,
  internid,
  intern: payload,
});

export const updatingIntern = {
  updateIntern,
  updateInternSuccess,
  updateInternError,
};

//delete intern
export const deleteIntern = ({ internId }) => ({
  type: DELETE_INTERN,
  internId,
});

export const deleteInternSuccess = (payload = {}) => ({
  type: DELETE_INTERN_SUCCESS,
  internId: payload,
});

export const deleteInternError = (payload = {}) => ({
  type: DELETE_INTERN_ERROR,
});
