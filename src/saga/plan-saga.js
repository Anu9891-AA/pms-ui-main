import { call, put, takeLatest } from "redux-saga/effects";
import {
  addingPlan,
  gettingPlan,
  deletePlan,
  deletePlanSuccess,
  deletePlanError,
} from "../actions/plan";
import { openModal } from "../actions/util";
import { ADD_PLAN, GET_ALL_PLAN, DELETE_PLAN } from "../actions/action";
import { addPlanApi, getAllPlanApi, deletePlanApi } from "../api/api";

// Map backend response → frontend state (backend uses planId; frontend expects id)
const normalizePlan = (p) => ({
  id: p.planId,
  goalId: p.goalId,
  name: p.name,
  level: p.level,
  shortDescription: p.shortDescription,
  longDescription: p.longDescription,
  goal: { id: p.goalId },  // selectPlan selector filters by e.goal["id"]
  createdDate: p.createdDate,
  updatedDate: p.updatedDate,
});

// Map frontend form → backend request
const toPlanRequest = (form) => ({
  name: form.name,
  goalId: form.goalId,
  level: form.level,
  shortDescription: form.shortDescription,
  longDescription: form.longDescription,
});

export function* getAllPlanEffect() {
  try {
    const { status, data } = yield call(getAllPlanApi, { method: "get" });
    if (status === 200 && data !== undefined) {
      yield put(gettingPlan.getAllPlanSuccess(data.map(normalizePlan)));
    } else {
      yield put(gettingPlan.getAllPlanError());
    }
  } catch {
    yield put(gettingPlan.getAllPlanError());
  }
}

export function* getAllPlanWatcher() {
  yield takeLatest(GET_ALL_PLAN, getAllPlanEffect);
}

//add new Plan...
export function* addPlanEffect(PlanData) {
  let { plan } = PlanData;
  try {
    const { status, data } = yield call(addPlanApi, toPlanRequest(plan));
    if (status === 200 && data !== undefined) {
      yield put(addingPlan.addPlanSuccess(normalizePlan(data)));
      yield put(openModal({ initialVal: {}, isOpen: false }));
    } else {
      yield put(
        addingPlan.addPlanError(
          data.message === null ? "Unknown-Error Ocurred..." : data.message
        )
      );
    }
  } catch (e) {
    yield put(addingPlan.addPlanError());
  }
}

export function* addPlanWatcher() {
  yield takeLatest(ADD_PLAN, addPlanEffect);
}

export function* deletePlanEffect(id) {
  const { planId } = id;
  console.log("id... for deleting the lead...", planId);
  try {
    const { status, data } = yield call(deletePlanApi, planId);
    if (status === 200 && data !== undefined) {
      yield put(deletePlanSuccess(planId));
    } else {
      yield put(deletePlanError(data));
    }
  } catch (e) {
    yield put(deletePlanError());
  }
}

export function* deletePlanWatcher() {
  yield takeLatest(DELETE_PLAN, deletePlanEffect);
}
