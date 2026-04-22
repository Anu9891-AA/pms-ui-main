/***
 * type: Action(mentor)
 * Operations : addMentor, updateMentor,getAllMentor, deleteMentor
 */

import {
  ADD_MENTOR_MINUTES,
  ADD_MENTOR_MINUTES_SUCCESS,
  ADD_MENTOR_MINUTES_ERROR,
  GET_ALL_MENTOR_MINUTES,
  GET_ALL_MENTOR_MINUTES_SUCCESS,
  GET_ALL_MENTOR_MINUTES_ERROR,
  GET_ALL_MENTOR_MINUTES_BY_INTERN,
  DELETE_INTERN_MENTOR,
  DELETE_INTERN_MENTOR_SUCCESS,
  DELETE_INTERN_MENTOR_ERROR,
} from "./action";

//create mentor
export const addMentor = (payload = {}) => ({
  type: ADD_MENTOR_MINUTES,
  mentor: payload,
});

export const addMentorSuccess = (payload = {}) => ({
  type: ADD_MENTOR_MINUTES_SUCCESS,
  mentor: payload,
});

export const addMentorError = () => ({
  type: ADD_MENTOR_MINUTES_ERROR,
});

export const addingMentor = {
  addMentor,
  addMentorSuccess,
  addMentorError,
};

//getMentor
export const getInternMentor = (payload = {}) => ({
  type: GET_ALL_MENTOR_MINUTES,
  mentor: payload,
});

export const getInternMentorSuccess = (payload = {}) => ({
  type: GET_ALL_MENTOR_MINUTES_SUCCESS,
  mentor: payload,
});

export const getInternMentorError = (payload = {}) => ({
  type: GET_ALL_MENTOR_MINUTES_ERROR,
});

export const gettingMentor = {
  getInternMentor,
  getInternMentorSuccess,
  getInternMentorError,
};

export const deleteMentor = ({ id } = {}) => ({
  type: DELETE_INTERN_MENTOR,
  id,
});

export const deleteMentorSuccess = (payload = {}) => ({
  type: DELETE_INTERN_MENTOR_SUCCESS,
  id: payload,
});
export const deleteMentorError = (payload = {}) => ({
  type: DELETE_INTERN_MENTOR_ERROR,
});
