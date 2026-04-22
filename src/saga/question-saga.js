import { call, put, takeLatest } from "redux-saga/effects";
import {
  GET_ALL_QUESTION,
  ADD_QUESTION,
  DELETE_QUESTION,
} from "../actions/action";
import {
  addQuestionError,
  addQuestionSuccess,
  deleteQuestionSuccess,
  deleteQuestionError,
  getAllQuestionSuccess,
  getAllQuestionError,
} from "../actions/question";
import { openModal } from "../actions/util";
import {
  addJ2eeQuestionApi,
  addMongoQuestionApi,
  addBigDataQuestionApi,
  getAllQuestionApi,
  deleteJ2eeQuestionsApi,
} from "../api/api";
// deleteQuestionApi,

export function* getAllQuestionEffect() {
  try {
    const { status, data } = yield call(getAllQuestionApi, { method: "get" });
    if (status === 200 && data !== undefined) {
      yield put(getAllQuestionSuccess(data));
    } else {
      yield put(getAllQuestionError());
    }
  } catch {
    yield put(getAllQuestionError());
  }
}

export function* getAllQuestionWatcher() {
  yield takeLatest(GET_ALL_QUESTION, getAllQuestionEffect);
}

// add new Question...
export function* addQuestionEffect(QuestionData) {
  let { question } = QuestionData;
  let result;
  try {
    if (question.module === "J2ee") {
      console.log("J2ee...");
      result = yield call(addJ2eeQuestionApi, question);
    } else if (question.module === "Mongodb") {
      console.log("MongoDb...");
      result = yield call(addMongoQuestionApi, question);
    } else if (question.module === "BigData") {
      console.log("BigData...");
      result = yield call(addBigDataQuestionApi, question);
    }

    let { status, data } = result;
    console.log("value from saga ... question...", data);
    if (status === 200 && data !== undefined) {
      yield put(addQuestionSuccess(data));
      yield put(openModal({ initialVal: {}, isOpen: false }));
    } else {
      yield put(
        addQuestionError(
          data.message === null ? "Unknown-Error Ocurred..." : data.message
        )
      );
    }
  } catch (e) {
    console.log("erroring out...", e);
    yield put(addQuestionError());
  }
}

export function* addQuestionWatcher() {
  yield takeLatest(ADD_QUESTION, addQuestionEffect);
}

export function* deleteQuestionEffect(id) {
  const { questionId } = id;
  try {
    const { status, data } = yield call(deleteJ2eeQuestionsApi, questionId);
    if (status === 200 && data !== undefined) {
      yield put(deleteQuestionSuccess(questionId));
    } else {
      yield put(deleteQuestionError(data));
    }
  } catch (e) {
    console.log("error...", e);
    yield put(deleteQuestionError());
  }
}

export function* deleteQuestionWatcher() {
  yield takeLatest(DELETE_QUESTION, deleteQuestionEffect);
}
