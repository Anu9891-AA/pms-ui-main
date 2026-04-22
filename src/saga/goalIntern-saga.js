import { call, put, takeLatest } from "redux-saga/effects";
import { addingInternGoal, gettingInternGoal } from "../actions/goalIntern";
import {
  manageInternGoalSuccess,
  manageInternGoalError,
} from "../actions/manageIntern";
import { openModal } from "../actions/util";
import {
  ADD_INTERN_GOAL,
  GET_ALL_INTERN_GOAL,
  GET_ALL_MANAGE_INTERN_GOAL,
} from "../actions/action";
import {
  addInternGoalApi,
  getAllInternGoalApi,
  getInternGoalByInternIdApi,
} from "../api/api";

export function* getAllInternGoalEffect() {
  try {
    const { status, data } = yield call(getAllInternGoalApi, { method: "get" });
    if (status === 200 && data !== undefined) {
      yield put(gettingInternGoal.getAllInternGoalSuccess(data));
    } else {
      yield put(gettingInternGoal.getAllInternGoalError());
    }
  } catch {
    yield put(gettingInternGoal.getAllInternGoalError());
  }
}

export function* getAllInternGoalWatcher() {
  yield takeLatest(GET_ALL_INTERN_GOAL, getAllInternGoalEffect);
}

export function* getInternGoalByInternEffect(goalData) {
  let { internGoal } = goalData;
  try {
    const { status, data } = yield call(getInternGoalByInternIdApi, internGoal);
    if (status === 200 && data !== undefined) {
      yield put(manageInternGoalSuccess(data));
    } else {
      yield put(manageInternGoalError());
    }
  } catch {
    yield put(manageInternGoalError());
  }
}

export function* getAllInternGoalByInternWatcher() {
  yield takeLatest(GET_ALL_MANAGE_INTERN_GOAL, getInternGoalByInternEffect);
}

//add new InternGoal...
export function* addInternGoalEffect(InternGoalData) {
  let { internGoal } = InternGoalData;
  try {
    const { status, data } = yield call(addInternGoalApi, internGoal);
    if (status === 200 && data !== undefined) {
      yield put(addingInternGoal.addInternGoalSuccess(data));
      yield put(openModal({ initialVal: {}, isOpen: false }));
    } else {
      yield put(
        addingInternGoal.addInternGoalError(
          data.message === null ? "Unknown-Error Ocurred..." : data.message
        )
      );
    }
  } catch (e) {
    yield put(addingInternGoal.addInternGoalError());
  }
}

export function* addInternGoalWatcher() {
  yield takeLatest(ADD_INTERN_GOAL, addInternGoalEffect);
}

// export function* deleteInternGoalEffect(id) {
//   const { InternGoalId } = id;
//   console.log("id... for deleting the lead...", InternGoalId);
//   try {
//     const { status, data } = yield call(deleteInternGoalApi, InternGoalId);
//     console.log("function*deleteInternGoalEffect -> InternGoal", InternGoal);
//     if (status === 200 && data !== undefined) {
//       yield put(deleteInternGoalSuccess(InternGoalId));
//     } else {
//       yield put(deleteInternGoalFailure(data));
//     }
//   } catch (e) {
//     yield put(deleteInternGoalFailure());
//   }
// }

// export function* deleteInternGoalWatcher() {
//   yield takeLatest("DELETE_InternGoal", deleteInternGoalEffect);
// }
