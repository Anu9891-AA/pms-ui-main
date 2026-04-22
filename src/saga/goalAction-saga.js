import { call, put, takeLatest } from "redux-saga/effects";
import { ADD_ACTION, GET_ALL_ACTION, DELETE_ACTION } from "../actions/action";
import {
  addingAction,
  gettingAllAction,
  deleteActionSuccess,
  deleteActionError,
  updateActionMessage,
} from "../actions/goalAction";
import { openModal } from "../actions/util";
import {
  addGoalActionApi,
  getAllGoalActionApi,
  deleteGoalActionApi,
} from "../api/api";

// Map backend response → frontend state (backend uses actionId; frontend expects id)
const normalizeAction = (a) => ({
  id: a.actionId,
  planId: a.planId,
  seqNo: a.seqNo,
  name: a.name,
  type: a.type,
  shortDescription: a.shortDescription,
  longDescription: a.longDescription,
  minimumDuration: a.minimumDuration,
  maximumDuration: a.maximumDuration,
  status: a.status,
  plan: { id: a.planId },  // selectAction selector filters by e.plan["id"]
  createdDate: a.createdDate,
  updatedDate: a.updatedDate,
});

// Map frontend form → backend request
const toActionRequest = (form) => ({
  name: form.name,
  planId: form.planId,
  seqNo: parseInt(form.seqNo) || 1,
  type: form.type || "",
  shortDescription: form.shortDescription,
  longDescription: form.longDescription,
  minimumDuration: parseInt(form.minimumDuration) || null,
  maximumDuration: parseInt(form.maximumDuration) || null,
});

export function* getAllGoalActionEffect() {
  try {
    const { status, data } = yield call(getAllGoalActionApi, { method: "get" });
    if (status === 200 && data !== undefined) {
      yield put(gettingAllAction.getAllActionSuccess(data.map(normalizeAction)));
    } else {
      yield put(gettingAllAction.getAllActionError());
    }
  } catch {
    yield put(gettingAllAction.getAllActionError());
  }
}

export function* getAllGoalActionWatcher() {
  yield takeLatest(GET_ALL_ACTION, getAllGoalActionEffect);
}

//add new Action...
export function* addGoalActionEffect(goalActionData) {
  let { goalAction } = goalActionData;
  try {
    const { status, data } = yield call(addGoalActionApi, toActionRequest(goalAction));
    if (status === 200 && data !== undefined) {
      yield put(addingAction.addActionSuccess(normalizeAction(data)));
      yield put(openModal({ initialVal: {}, isOpen: false }));
    } else {
      yield put(
        addingAction.addActionError(
          data.message === null ? "Unknown-Error Ocurred..." : data.message
        )
      );
    }
  } catch (e) {
    console.log("erroring out...", e);
    yield put(addingAction.addActionError());
  }
}

export function* addGoalActionWatcher() {
  yield takeLatest(ADD_ACTION, addGoalActionEffect);
}

export function* deleteGoalActionEffect(id) {
  const { goalActionId } = id;
  console.log("id... for deleting the lead...", goalActionId);
  try {
    const { status, data } = yield call(deleteGoalActionApi, goalActionId);
    if (status === 200 && data !== undefined) {
      yield put(deleteActionSuccess(goalActionId));
    } else {
      yield put(deleteActionError(data));
    }
  } catch (e) {
    console.log("error...", e);
    yield put(deleteActionError());
  }
}

export function* deleteGoalActionWatcher() {
  yield takeLatest(DELETE_ACTION, deleteGoalActionEffect);
}
