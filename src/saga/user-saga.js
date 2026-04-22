import { call, put, takeLatest } from "redux-saga/effects";
import { ADD_USER, GET_ALL_USER } from "../actions/action";
import {
  addUserFailure,
  addUserSuccess,
  getAllUserSuccess,
  getAllUserFailure,
  deleteUserSuccess,
  deleteUserFailure,
} from "../actions/user";
import { openModal } from "../actions/util";
import { addUserApi, getAllusers, deleteUserApi } from "../api/api";

export function* addUserEffect(userData) {
  let { user } = userData;
  try {
    const { data, status } = yield call(addUserApi, user);
    if (status === 200 && data !== undefined) {
      yield put(addUserSuccess(data));
      yield put(openModal({ initialVal: {}, isOpen: false }));
    } else {
      yield put(
        addUserFailure(
          data.message === null ? "Unknown-Error Ocurred..." : data.message
        )
      );
    }
  } catch (e) {
    yield put(addUserFailure());
  }
}

export function* addUserActionWatcher() {
  yield takeLatest(ADD_USER, addUserEffect);
}

const normalizeUser = (user) => ({
  ...user,
  userFirstName: user.user_firstname || user.userFirstName,
  userLastName: user.user_lastname || user.userLastName,
  userEmail: user.user_email || user.userEmail,
  userRole: user.user_role || user.userRole,
  userPrimaryPhone: user.user_phone_primary || user.userPrimaryPhone,
  userLocation: user.user_location || user.userLocation,
  userLoginId: user.user_loginid || user.userLoginId,
  userStatus: user.user_status || user.userStatus,
});

//getUser data...
export function* getUserEffect() {
  try {
    const { status, data } = yield call(getAllusers);
    if (status === 200 && data !== undefined) {
      const normalizedData = Array.isArray(data)
        ? data.map(normalizeUser)
        : data;
      yield put(getAllUserSuccess(normalizedData));
    } else {
      yield put(getAllUserFailure());
    }
  } catch (e) {
    yield put(getAllUserFailure());
  }
}

export function* getUserActionWatcher() {
  yield takeLatest(GET_ALL_USER, getUserEffect);
}

export function* deleteUserEffect(id) {
  const { userId } = id;
  console.log("id... for deleting the user...", userId);
  try {
    const { status, data } = yield call(deleteUserApi, userId);
    if (status === 200 && data !== undefined) {
      yield put(deleteUserSuccess(userId));
    } else {
      yield put(deleteUserFailure(data));
    }
  } catch (e) {
    yield put(deleteUserFailure());
  }
}

export function* deleteUserWatcher() {
  yield takeLatest("DELETE_USER", deleteUserEffect);
}
