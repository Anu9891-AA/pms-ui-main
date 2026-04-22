import { call, put, takeLatest } from "redux-saga/effects";
import { addingInternPlan, gettingInternPlan } from "../actions/planIntern";
import {
  manageInternPlan,
  manageInternPlanSuccess,
  manageInternPlanError,
} from "../actions/manageIntern";
import { openModal } from "../actions/util";
import {
  ADD_INTERN_PLAN,
  GET_ALL_INTERN_PLAN,
  GET_ALL_MANAGE_INTERN_PLAN,
} from "../actions/action";
import {
  addInternPlanApi,
  getInternPlanApi,
  getInternPlanByInternIdApi,
} from "../api/api";

export function* getAllInternPlanEffect() {
  try {
    const { status, data } = yield call(getInternPlanApi, { method: "get" });
    if (status === 200 && data !== undefined) {
      yield put(gettingInternPlan.getInternPlanSuccess(data));
    } else {
      yield put(gettingInternPlan.getInternPlanError());
    }
  } catch {
    yield put(gettingInternPlan.getInternPlanError());
  }
}

export function* getAllInternPlanWatcher() {
  yield takeLatest(GET_ALL_INTERN_PLAN, getAllInternPlanEffect);
}

export function* getAllInternPlanByInternIdEffect(internData) {
  let { internPlan } = internData;
  try {
    const { status, data } = yield call(getInternPlanByInternIdApi, internPlan);
    if (status === 200 && data !== undefined) {
      yield put(manageInternPlanSuccess(data));
    } else {
      yield put(manageInternPlanError());
    }
  } catch {
    yield put(manageInternPlanError());
  }
}

export function* getAllInternPlanByInternIdWatcher() {
  yield takeLatest(
    GET_ALL_MANAGE_INTERN_PLAN,
    getAllInternPlanByInternIdEffect
  );
}

//add new Plan...
export function* addInternPlanEffect(PlanData) {
  let { internPlan } = PlanData;
  console.log("function*addInternPlanEffect -> internPlans", internPlan);
  try {
    const { status, data } = yield call(addInternPlanApi, internPlan);
    if (status === 200 && data !== undefined) {
      yield put(addingInternPlan.addInternPlanSuccess(data));
      yield put(openModal({ initialVal: {}, isOpen: false }));
    } else {
      yield put(
        addingInternPlan.addInternPlanError(
          data.message === null ? "Unknown-Error Ocurred..." : data.message
        )
      );
    }
  } catch (e) {
    yield put(addingInternPlan.addInternPlanError());
  }
}

export function* addInternPlanWatcher() {
  yield takeLatest(ADD_INTERN_PLAN, addInternPlanEffect);
}

// export function* deletePlanEffect(id) {
//   const { PlanId } = id;
//   console.log("id... for deleting the lead...", PlanId);
//   try {
//     const { status, data } = yield call(deletePlanApi, PlanId);
//     console.log("function*deletePlanEffect -> Plan", Plan);
//     if (status === 200 && data !== undefined) {
//       yield put(deletePlanSuccess(PlanId));
//     } else {
//       yield put(deletePlanFailure(data));
//     }
//   } catch (e) {
//     yield put(deletePlanFailure());
//   }
// }

// export function* deletePlanWatcher() {
//   yield takeLatest("DELETE_Plan", deletePlanEffect);
// }
