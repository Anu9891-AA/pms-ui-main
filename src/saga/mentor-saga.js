import { call, put, takeLatest } from "redux-saga/effects";
import {
  addingMentor,
  gettingMentor,
  deleteMentor,
  deleteMentorSuccess,
  deleteMentorError,
} from "../actions/mentor";
import { openModal } from "../actions/util";
import {
  ADD_MENTOR_MINUTES,
  GET_ALL_MENTOR_MINUTES,
  GET_ALL_MENTOR_MINUTES_BY_INTERN,
} from "../actions/action";
import {
  getMentorByInternIdApi,
  addMentorApi,
  getAllMentorApi,
  deleteMentorApi,
} from "../api/api";

export function* getAllMentorEffect() {
  try {
    const { status, data } = yield call(getAllMentorApi, { method: "get" });
    if (status === 200 && data !== undefined) {
      yield put(gettingMentor.getInternMentorSuccess(data));
    } else {
      yield put(gettingMentor.getInternMentorError());
    }
  } catch {
    yield put(gettingMentor.getInternMentorError());
  }
}

export function* getAllMentorWatcher() {
  yield takeLatest(GET_ALL_MENTOR_MINUTES, getAllMentorEffect);
}

export function* getAllMentorByInternEffect(mentorData) {
  let { mentor } = mentorData;
  try {
    const { status, data } = yield call(getMentorByInternIdApi, mentor);
    if (status === 200 && data !== undefined) {
      yield put(gettingMentor.getInternMentorSuccess(data));
    } else {
      yield put(gettingMentor.getInternMentorError());
    }
  } catch {
    yield put(gettingMentor.getInternMentorError());
  }
}

export function* getAllMentorByInternWatcher() {
  yield takeLatest(
    GET_ALL_MENTOR_MINUTES_BY_INTERN,
    getAllMentorByInternEffect
  );
}

//add new Mentor...
export function* addMentorEffect(MentorData) {
  let { mentor } = MentorData;
  try {
    const { status, data } = yield call(addMentorApi, mentor);
    if (status === 200 && data !== undefined) {
      yield put(addingMentor.addMentorSuccess(data));
      yield put(openModal({ initialVal: {}, isOpen: false }));
    } else {
      yield put(
        addingMentor.addMentorError(
          data.message === null ? "Unknown-Error Ocurred..." : data.message
        )
      );
    }
  } catch (e) {
    yield put(addingMentor.addMentorError());
  }
}

export function* addMentorWatcher() {
  yield takeLatest(ADD_MENTOR_MINUTES, addMentorEffect);
}

export function* deleteMentorEffect(input) {
  const { id } = input;
  console.log("id... for deleting the lead...", id);
  try {
    const { status, data } = yield call(deleteMentorApi, id);
    if (status === 200 && data !== undefined) {
      yield put(deleteMentorSuccess(id));
    } else {
      yield put(deleteMentorError(data));
    }
  } catch (e) {
    yield put(deleteMentorError());
  }
}

export function* deleteMentorWatcher() {
  yield takeLatest("DELETE_INTERN_MENTOR", deleteMentorEffect);
}
