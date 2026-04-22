import { call, takeLatest } from "redux-saga/effects";
import { triggerRemainderApi } from "./../api/api";

export function* triggerRemainderEffect(id) {
  try {
    yield call(triggerRemainderApi);
  } catch (e) {
    console.log("function*triggerRemainderEffect -> e", e);
  }
}

export function* triggerRemainderWatcher() {
  yield takeLatest("TRIGGER_REMAINDER", triggerRemainderEffect);
}
