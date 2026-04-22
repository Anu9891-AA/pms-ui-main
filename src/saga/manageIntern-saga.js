import { call, put, takeLatest } from "redux-saga/effects";
import {
  GET_ALL_MANAGE_INTERN_ACTION,
  GET_ALL_MANAGE_INTERN_GOAL,
  GET_ALL_MANAGE_INTERN_MENTOR,
  GET_ALL_MANAGE_INTERN_PLAN,
  UPDATE_INTERN_MENTOR_MINUTES,
  DELETE_INTERN_GOAL,
  DELETE_INTERN_PLAN,
  DELETE_INTERN_ACTION,
} from "../actions/action";
import {
  manageInternActionError,
  manageInternActionSuccess,
  manageInternGoalError,
  manageInternGoalSuccess,
  manageInternMentorError,
  manageInternMentorSuccess,
  manageInternPlanError,
  manageInternPlanSuccess,
  updateInternMentorSuccess,
  updateInternMentorError,
  deleteInternGoal,
  deleteInternGoalSuccess,
  deleteInternGoalError,
  deleteInternPlanSuccess,
  deleteInternPlanError,
  deleteInternAction,
  deleteInternActionSuccess,
  deleteInternActionError,
} from "../actions/manageIntern";
import { openModal } from "../actions/util";
import {
  getInternGoalByInternIdApi,
  getInternPlanByInternIdApi,
  getInternActionByInternIdApi,
  getMentorByInternIdApi,
  addMentorApi,
  deleteInternGoalApi,
  deleteInternPlanApi,
  deleteInternActionApi,
} from "../api/api";

export function* getAllManageInternGoalEffect(internData) {
  let { manageInternGoal } = internData;
  try {
    const { status, data } = yield call(
      getInternGoalByInternIdApi,
      manageInternGoal
    );
    if (status === 200 && data !== undefined) {
      yield put(manageInternGoalSuccess(data));
    } else {
      yield put(manageInternGoalError());
    }
  } catch {
    yield put(manageInternGoalError());
  }
}

export function* getAllManageInternGoalWatcher() {
  yield takeLatest(GET_ALL_MANAGE_INTERN_GOAL, getAllManageInternGoalEffect);
}

export function* getAllManageInternPlanEffect(internData) {
  let { manageInternPlan } = internData;
  try {
    const { status, data } = yield call(
      getInternPlanByInternIdApi,
      manageInternPlan
    );
    if (status === 200 && data !== undefined) {
      yield put(manageInternPlanSuccess(data));
    } else {
      yield put(manageInternPlanError());
    }
  } catch {
    yield put(manageInternPlanError());
  }
}

export function* getAllManageInternPlanWatcher() {
  yield takeLatest(GET_ALL_MANAGE_INTERN_PLAN, getAllManageInternPlanEffect);
}

export function* getAllManageInternActionEffect(internData) {
  let { manageInternAction } = internData;
  try {
    const { status, data } = yield call(
      getInternActionByInternIdApi,
      manageInternAction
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

export function* getAllManageInternActionWatcher() {
  yield takeLatest(
    GET_ALL_MANAGE_INTERN_ACTION,
    getAllManageInternActionEffect
  );
}

export function* getAllManageInternMentorEffect(internData) {
  let { manageInternMentor } = internData;
  try {
    const { status, data } = yield call(
      getMentorByInternIdApi,
      manageInternMentor
    );
    if (status === 200 && data !== undefined) {
      yield put(manageInternMentorSuccess(data));
    } else {
      yield put(manageInternMentorError());
    }
  } catch {
    yield put(manageInternMentorError());
  }
}

export function* getAllManageInternMentorWatcher() {
  yield takeLatest(
    GET_ALL_MANAGE_INTERN_MENTOR,
    getAllManageInternMentorEffect
  );
}

// add new Mentor...
export function* updateInternMentorEffect(MentorData) {
  let { manageInternMentor } = MentorData;
  try {
    const { status, data } = yield call(addMentorApi, manageInternMentor);
    if (status === 200 && data !== undefined) {
      yield put(updateInternMentorSuccess(data));
      yield put(openModal({ initialVal: {}, isOpen: false }));
    } else {
      yield put(
        updateInternMentorError(
          data.message === null ? "Unknown-Error Ocurred..." : data.message
        )
      );
    }
  } catch (e) {
    console.log("e.....", e);
    yield put(updateInternMentorError());
  }
}

export function* updateInternMentorWatcher() {
  yield takeLatest(UPDATE_INTERN_MENTOR_MINUTES, updateInternMentorEffect);
}

// Delete Intern Goal...
export function* deleteInternGoalEffect(internGoalData) {
  let { internGoalId, internId } = internGoalData;
  try {
    const { status, data } = yield call(deleteInternGoalApi, {
      internGoalId,
      internId,
    });
    if (status === 200 && data !== undefined) {
      yield put(deleteInternGoalSuccess(internGoalId[0]));
    } else {
      yield put(
        deleteInternGoalError(
          data.message === null ? "Unknown-Error Ocurred..." : data.message
        )
      );
    }
  } catch (e) {
    console.log("e.....", e);
    yield put(deleteInternGoalError());
  }
}

export function* deleteInternGoalWatcher() {
  yield takeLatest(DELETE_INTERN_GOAL, deleteInternGoalEffect);
}

// Delete Intern Plan...
export function* deleteInternPlanEffect(internPlanData) {
  let { internPlanId, internId } = internPlanData;
  try {
    const { status, data } = yield call(deleteInternPlanApi, {
      internPlanId,
      internId,
    });
    if (status === 200 && data !== undefined) {
      yield put(deleteInternPlanSuccess(internPlanId));
    } else {
      yield put(
        deleteInternPlanError(
          data.message === null ? "Unknown-Error Ocurred..." : data.message
        )
      );
    }
  } catch (e) {
    console.log("e.....", e);
    yield put(deleteInternPlanError());
  }
}

export function* deleteInternPlanWatcher() {
  yield takeLatest(DELETE_INTERN_PLAN, deleteInternPlanEffect);
}

// Delete Intern Action..
export function* deleteInternActionEffect(internActionData) {
  let { internActionId, internId } = internActionData;
  try {
    const { status, data } = yield call(deleteInternActionApi, {
      internActionId,
      internId,
    });
    if (status === 200 && data !== undefined) {
      yield put(deleteInternActionSuccess(internActionId));
    } else {
      yield put(
        deleteInternActionError(
          data.message === null ? "Unknown-Error Ocurred..." : data.message
        )
      );
    }
  } catch (e) {
    console.log("e.....", e);
    yield put(deleteInternActionError());
  }
}

export function* deleteInternActionWatcher() {
  yield takeLatest(DELETE_INTERN_ACTION, deleteInternActionEffect);
}
