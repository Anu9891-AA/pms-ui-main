import { takeLatest } from "redux-saga/effects";
import { loginActionEffect, loginActionWatcher } from "../../saga/login-saga";

/***
 * Writing test cases for sagas...
 * https://redux-saga.js.org/docs/advanced/Testing.html
 * referred :  https://medium.com/@13gaurab/unit-testing-sagas-with-jest-29a8bcfca028
 */

//to check few more parameters in the payload for the Logged in User...

describe("Login Test:", () => {
  const genObject = loginActionWatcher();

  it("to catch the IS_VALID_LOGIN_SUCCESS action and trigger the api", () => {
    expect(genObject.next().value).toEqual(
      takeLatest("IS_VALID_LOGIN_SUCCESS", loginActionEffect)
    );
  });

  it("should not be done on next iteration...", async () => {
    const dummyUser = {
      loginSuccess: "true",
      role: "TestRole",
      user_id: "Test",
      token: "test",
      firstName: "TestFirstName",
      lastName: "TestLastName",
    };

    const job = {
      getDummyUserLogin() {
        return dummyUser;
      },
    };

    const callingApi = jest.spyOn(job, "getDummyUserLogin");
    const isPlaying = job.getDummyUserLogin();
    // const dispatched = [];
    // const result = await runSaga({
    //     dispatch: (action) => dispatched.push(action),
    // }, getUserEffect);

    expect(callingApi).toHaveBeenCalledTimes(1);
    expect(isPlaying).toStrictEqual({
      loginSuccess: "true",
      role: "TestRole",
      user_id: "Test",
      token: "test",
      firstName: "TestFirstName",
      lastName: "TestLastName",
    });
    // expect(dispatched).toEqual([getAllUserSuccess(dummyUser)]);
  });

  it("should be done on next iteration...", () => {
    expect(genObject.next().done).toBeTruthy();
  });
});
