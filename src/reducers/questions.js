import {
  ADD_QUESTION,
  ADD_QUESTION_SUCCESS,
  ADD_QUESTION_ERROR,
  GET_ALL_QUESTION,
  GET_ALL_QUESTION_SUCCESS,
  GET_ALL_QUESTION_ERROR,
  UPDATE_QUESTION_MESSAGE,
  DELETE_QUESTION,
  DELETE_QUESTION_SUCCESS,
  DELETE_QUESTION_ERROR,
} from "../actions/action";
import { sortBy } from "lodash";

/***
 * default Intern Question is nothing but an goalQuestion in web page...
 */
const question = {
  questionId: "",
  questionType: "",
  question: "",
  options: "",
  correctAnswer: "",
};

const initialStateValue = {
  questionLoading: false,
  questionError: false,
  questions: [],
  message: "",
};

export const questionReducer = (state = initialStateValue, action) => {
  // console.log("Question from goalQuestion REducer...", Question);
  switch (action.type) {
    case GET_ALL_QUESTION:
      return { ...state, questionLoading: true, questionError: false };
    case GET_ALL_QUESTION_SUCCESS:
      return {
        ...state,
        questions: sortBy(action.question, ["planId", "seqNo"]),
        questionLoading: false,
        questionError: false,
      };
    case GET_ALL_QUESTION_ERROR:
      return { ...state, questionError: true };

    case ADD_QUESTION:
      return { ...state, questionLoading: true, questionError: false };
    case ADD_QUESTION_SUCCESS:
      let { id } = action.question;
      let data = state.questions.filter((e) => e.id !== id);
      data = [...data, action.question];
      return {
        ...state,
        questions: sortBy(data, ["id"]),
        questionLoading: false,
        questionError: false,
      };
    case ADD_QUESTION_ERROR:
      return {
        ...state,
        questionLoading: false,
        questionError: true,
        message: action.message.includes("ConstraintViolationException")
          ? "Please make sure Sequence no is Unique for selected Plan..."
          : action.message,
      };

    case DELETE_QUESTION:
      return { ...state, questionLoading: true, questionError: false };

    case DELETE_QUESTION_SUCCESS:
      let x = state.questions.filter(
        (e) => !action.questionId.join("").includes(e.id)
      );
      return {
        ...state,
        questions: x,
        questionLoading: false,
        questionError: true,
        message: action.message,
      };
    case DELETE_QUESTION_ERROR:
      return { ...state, questionLoading: false, questionError: true };

    case UPDATE_QUESTION_MESSAGE:
      return {
        ...state,
        message: question.message,
      };

    default:
      return state;
  }
};
