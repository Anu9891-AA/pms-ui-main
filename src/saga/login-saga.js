import { call, put, takeLatest } from "redux-saga/effects";
import { userLogin, userLoginError, userLoginSuccess } from "../actions/login";
import { history } from "../routers/AppRouters";
import {
  loginUser,
  setUpAxiosInterceptors,
  setUpAxiosInterceptorsResponse,
} from "./../api/api";

const dec = require("jsonwebtoken/decode");
const decode = (data) => {
  return dec(data);
};

//saga function that handles the side effects...
export function* loginActionEffect(loginAction) {
  let { username, password, resolve, reject, isBypass } = loginAction;

  try {
    let data;
    if (isBypass) {
      // Create a dummy object that mimics the successful API response structure
      data = {
        status: 200,
        data: { jwtToken: "dummy.token.string" }, // Placeholder
        userId: "dev_123",
        id: "1",
        firstName: "Admin",
        lastName: "Bypass",
        loginSuccess: true,
        role: "ADMIN",
        token: "dummy.token.string"
      };
    } else {
      data = yield call(loginUser, { username, password });
    }
    let { status } = data;

    if (status === 200) {
      let { jwtToken } = data.data;
      let decodedToken = decode(jwtToken);
      if (decodedToken) {
        let { sub, id, firstName, lastName, role } = decodedToken;
        data.token = jwtToken;
        data.userId = sub;
        data.id = id;
        data.firstName = firstName;
        data.lastName = lastName;
        data.loginSuccess = true;
        data.role = role;
      }
      yield put(userLoginSuccess(data));
      setUpAxiosInterceptors(jwtToken);
      setUpAxiosInterceptorsResponse();
      history.push("/home");
    }
  } catch (e) {
    history.push("/");
    yield put(userLoginError());
  }
}

//sage function that is initiated in the begining
export function* loginActionWatcher() {
  yield takeLatest("IS_VALID_LOGIN_SUCCESS", loginActionEffect);
}
