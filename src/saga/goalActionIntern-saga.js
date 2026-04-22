import { call, put, takeLatest } from "redux-saga/effects";
import {
  ADD_INTERN_ACTION,
  GET_ALL_INTERN_ACTION,
  GET_ALL_MANAGE_INTERN_ACTION,
} from "../actions/action";
import {
  gettingAllInternAction,
  addingInternAction,
} from "../actions/goalActionIntern";
import {
  manageInternActionSuccess,
  manageInternActionError,
} from "../actions/manageIntern";
import { openModal } from "../actions/util";
import {
  getInternActionByInternIdApi,
  addInternActionApi,
  getAllInternGoalActionApi,
} from "../api/api";

export function* getAllInternGoalActionEffect() {
  try {
    const { status, data } = yield call(getAllInternGoalActionApi, {
      method: "get",
    });
    if (status === 200 && data !== undefined) {
      yield put(gettingAllInternAction.getAllInternActionSuccess(data));
    } else {
      yield put(gettingAllInternAction.getAllInternActionError());
    }
  } catch {
    yield put(gettingAllInternAction.getAllInternActionError());
  }
}

export function* getAllInternGoalActionWatcher() {
  yield takeLatest(GET_ALL_INTERN_ACTION, getAllInternGoalActionEffect);
}

export function* getAllInternGoalActionByInternIdEffect(internPlan) {
  let { internAction } = internPlan;
  try {
    const { status, data } = yield call(
      getInternActionByInternIdApi,
      internAction
    );
    if (status === 200 && data !== undefined) {
      yield put(manageInternActionSuccess(data));
    } else {
      yield put(manageInternActionError());
    }
  } catch {
    yield put(manageInternActionError());
  }
}

export function* getAllInternGoalActionByInternIdWatcher() {
  yield takeLatest(
    GET_ALL_MANAGE_INTERN_ACTION,
    getAllInternGoalActionByInternIdEffect
  );
}

//add new Plan...
export function* addInternGoalActionEffect(actionData) {
  let { internAction } = actionData;
  console.log("function*addInternPlanEffect -> internPlans", actionData);
  try {
    const { status, data } = yield call(addInternActionApi, internAction);
    if (status === 200 && data !== undefined) {
      yield put(addingInternAction.addInternActionSuccess(data));
      yield put(openModal({ initialVal: {}, isOpen: false }));
    } else {
      yield put(
        addingInternAction.addInternActionError(
          data.message === null ? "Unknown-Error Ocurred..." : data.message
        )
      );
    }
  } catch (e) {
    yield put(addingInternAction.addInternActionError());
  }
}

export function* addInternGoalActionWatcher() {
  yield takeLatest(ADD_INTERN_ACTION, addInternGoalActionEffect);
}

// export function* deleteGoalEffect(id) {
//   const { goalId } = id;
//   console.log("id... for deleting the lead...", goalId);
//   try {
//     const { status, data } = yield call(deleteGoalApi, goalId);
//     console.log("function*deleteGoalEffect -> Goal", Goal);
//     if (status === 200 && data !== undefined) {
//       yield put(deleteGoalSuccess(goalId));
//     } else {
//       yield put(deleteGoalFailure(data));
//     }
//   } catch (e) {
//     yield put(deleteGoalFailure());
//   }
// }

// export function* deleteGoalWatcher() {
//   yield takeLatest("DELETE_GOAL", deleteGoalEffect);
// }
