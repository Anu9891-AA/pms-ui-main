import {
  userLogin,
  userLoginSuccess,
  userLoginError,
} from "../../actions/login";
import {
  LOGIN_REQUEST,
  LOGIN_REQUEST_SUCCESS,
  LOGIN_REQUEST_ERROR,
} from "../../actions/action";

//to test the user actions for the logged in user...
describe("Login Module...validation", () => {
  test("checking userLogin Modules...", () => {
    const expectedAction = {
      type: LOGIN_REQUEST,
      login: {
        loading: true,
      },
    };
    expect(userLogin()).toEqual(expectedAction);
  });

  //checking whether true is coming...
  test("Login sucess is true...", () => {
    const x = userLoginSuccess({ role: "ping-pong", loginSuccess: true });
    expect(x).toEqual({
      type: LOGIN_REQUEST_SUCCESS,
      login: {
        role: "ping-pong",
        loginSuccess: true,
      },
    });
  });

  test("What happens if Login error is occured...", () => {
    const x = userLoginError({ role: "ping-pong", loginSuccess: true });
    expect(x).toEqual({
      type: LOGIN_REQUEST_ERROR,
    });
  });
});
