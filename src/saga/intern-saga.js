import { call, put, takeLatest } from "redux-saga/effects";
import { ADD_INTERN, DELETE_INTERN, GET_ALL_INTERN } from "../actions/action";
import {
  addingIntern,
  gettingIntern,
  deleteIntern,
  deleteInternError,
  deleteInternSuccess,
} from "../actions/intern";
import { addInternApi, getAllInterns, deleteInternApi } from "../api/api";
import { openModal } from "../actions/util";

export function* addInternEffect(internData) {
  let { intern } = internData;
  try {
    const { status, data } = yield call(addInternApi, intern);
    if (status === 200 && data !== undefined) {
      console.log("adding intern...", data);
      yield put(addingIntern.addInternSuccess(data));
      yield put(openModal({ initialVal: {}, isOpen: false }));
    } else {
      yield put(
        addingIntern.addInternError(
          data.message === null ? "Unknown-Error Ocurred..." : data.message
        )
      );
    }
  } catch (e) {
    console.log("eerrror...", e);
    yield put(addingIntern.addInternError());
  }
}

export function* addInternActionWatcher() {
  yield takeLatest(ADD_INTERN, addInternEffect);
}

export function* getAllInternEffect() {
  try {
    const { status, data } = yield call(getAllInterns, { method: "get" });
    if (status === 200 && data !== undefined) {
      yield put(gettingIntern.getAllInternSuccess(data));
    } else {
      yield put(gettingIntern.getAllInternError());
    }
  } catch (e) {
    console.log("eerrror...", e);
    yield put(gettingIntern.getAllInternError());
  }
}

export function* getAllInternActionWatcher() {
  yield takeLatest(GET_ALL_INTERN, getAllInternEffect);
}

export function* deleteInternEffect(id) {
  const { internId } = id;
  console.log("id... for deleting the lead...", internId);
  try {
    const { status, data } = yield call(deleteInternApi, internId);
    if (status === 200 && data !== undefined) {
      yield put(deleteInternSuccess(internId));
    } else {
      yield put(deleteInternError(data));
    }
  } catch (e) {
    yield put(deleteInternError());
  }
}

export function* deleteInternWatcher() {
  yield takeLatest(DELETE_INTERN, deleteInternEffect);
}
