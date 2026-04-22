/***
 * type: QUESTION(activity)
 * Operations : addActivity, updateActivity,getAllActivity, deleteActivity
 */

import {
  ADD_QUESTION,
  ADD_QUESTION_SUCCESS,
  ADD_QUESTION_ERROR,
  GET_ALL_QUESTION,
  GET_ALL_QUESTION_SUCCESS,
  GET_ALL_QUESTION_ERROR,
  DELETE_QUESTION,
  DELETE_QUESTION_SUCCESS,
  DELETE_QUESTION_ERROR,
  UPDATE_QUESTION_MESSAGE,
} from "./action";

//create activity
export const addQuestion = (payload = {}) => ({
  type: ADD_QUESTION,
  question: payload,
});

export const addQuestionSuccess = (payload = {}) => ({
  type: ADD_QUESTION_SUCCESS,
  question: payload,
});

export const addQuestionError = (payload = {}) => ({
  type: ADD_QUESTION_ERROR,
  message: payload,
});

export const addingQuestion = {
  addQuestion,
  addQuestionSuccess,
  addQuestionError,
};

//getActivity
export const getAllQuestion = (payload = {}) => ({
  type: GET_ALL_QUESTION,
  question: payload,
});

export const getAllQuestionSuccess = (payload = {}) => ({
  type: GET_ALL_QUESTION_SUCCESS,
  question: payload,
});

export const getAllQuestionError = (payload = {}) => ({
  type: GET_ALL_QUESTION_ERROR,
});

export const gettingAllQuestion = {
  getAllQuestion,
  getAllQuestionSuccess,
  getAllQuestionError,
};

export const deleteQuestion = ({ questionId } = {}) => ({
  type: DELETE_QUESTION,
  questionId,
});

export const deleteQuestionSuccess = (payload = {}) => ({
  type: DELETE_QUESTION_SUCCESS,
  questionId: payload,
});
export const deleteQuestionError = (payload = {}) => ({
  type: DELETE_QUESTION_ERROR,
  question: payload,
});

//update QUESTION Message...
export const updateQuestionMessage = () => ({
  type: UPDATE_QUESTION_MESSAGE,
  message: "",
});
