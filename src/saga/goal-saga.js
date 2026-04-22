import { call, put, takeLatest } from "redux-saga/effects";
import {
  addingGoal,
  deleteGoalError,
  gettingGoal,
  deleteGoal,
  deleteGoalSuccess,
} from "../actions/goal";
import { openModal } from "../actions/util";
import { ADD_GOAL, GET_ALL_GOAL, DELETE_GOAL } from "./../actions/action";
import { addGoalApi, getAllGoalApi, deleteGoalApi } from "./../api/api";

// Map backend response → frontend state (backend uses goalId; frontend expects id)
const normalizeGoal = (g) => ({
  id: g.goalId,
  goalName: g.goalName,
  shortDescription: g.shortDescription,
  longDescription: g.longDescription,
  minimumDuration: g.minimumDuration,
  maximumDuration: g.maximumDuration,
  goalStatus: g.goalStatus === "Active",
  createdDate: g.createdDate,
  updatedDate: g.updatedDate,
});

// Map frontend form → backend request (form uses minDuration; API expects minimumDuration)
const toGoalRequest = (form) => ({
  goalName: form.goalName,
  shortDescription: form.shortDescription,
  longDescription: form.longDescription,
  minimumDuration: parseInt(form.minDuration) || 0,
  maximumDuration: parseInt(form.maxDuration) || 0,
});

export function* getAllGoalEffect() {
  try {
    const { status, data } = yield call(getAllGoalApi, { method: "get" });
    if (status === 200 && data !== undefined) {
      yield put(gettingGoal.getAllGoalSuccess(data.map(normalizeGoal)));
    } else {
      yield put(gettingGoal.getAllGoalError());
    }
  } catch {
    yield put(gettingGoal.getAllGoalError());
  }
}

export function* getAllGoalWatcher() {
  yield takeLatest(GET_ALL_GOAL, getAllGoalEffect);
}

//add new Goal...
export function* addGoalEffect(goalData) {
  let { goal } = goalData;
  try {
    const { status, data } = yield call(addGoalApi, toGoalRequest(goal));
    if (status === 200 && data !== undefined) {
      yield put(addingGoal.addGoalSuccess(normalizeGoal(data)));
      yield put(openModal({ initialVal: {}, isOpen: false }));
    } else {
      yield put(
        addingGoal.addGoalError(
          data.message === null ? "Unknown-Error Ocurred..." : data.message
        )
      );
    }
  } catch (e) {
    yield put(addingGoal.addGoalError());
  }
}

export function* addGoalWatcher() {
  yield takeLatest(ADD_GOAL, addGoalEffect);
}

export function* deleteGoalEffect(id) {
  const { goalId } = id;
  console.log("id... for deleting the lead...", goalId);
  try {
    const { status, data } = yield call(deleteGoalApi, goalId);
    if (status === 200 && data !== undefined) {
      yield put(deleteGoalSuccess(goalId));
    } else {
      yield put(deleteGoalError(data));
    }
  } catch (e) {
    yield put(deleteGoalError());
  }
}

export function* deleteGoalWatcher() {
  yield takeLatest(DELETE_GOAL, deleteGoalEffect);
}
