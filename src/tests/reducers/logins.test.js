import { loginReducer } from "../../reducers/logins";
// import bucketData from "./../fixtures/bucketsFixtures";

describe(`Logins functionality`, () => {
  test(`Should setup the default values for the Logins...`, () => {
    const state = loginReducer(undefined, { type: "@@INIT" });
    expect(state).toEqual({
      loginSuccess: false,
      role: "",
      user_id: "",
      firstName: "",
      lastName: "",
      token: "",
      loading: false,
      error: false,
    });
  });

  //before allowing the user login this will set the loading to true...
  test(`Should change the state of loading to true before adding new User...`, () => {
    const login = {
      loginSuccess: false,
      role: "",
      userId: "",
      firstName: "",
      lastName: "",
      token: "",
      loading: false,
      error: false,
    };
    const action = { type: "LOGIN_REQUEST", login };
    const state = loginReducer(undefined, action);
    expect(state).toEqual({
      loginSuccess: false,
      role: "",
      user_id: "",
      firstName: "",
      lastName: "",
      token: "",
      loading: true,
      error: false,
    });
  });

  // // after success, updating the state with new data and setting the loading to false...
  test(`Should update the state with logged in User...`, () => {
    const login = {
      loginSuccess: true,
      role: "sadmin",
      userId: "bingo",
      firstName: "bingo",
      lastName: "robie",
      token: "xyz...",
      loading: false,
      error: false,
    };
    const initialValue = {
      loginSuccess: false,
      role: "",
      user_id: "",
      firstName: "",
      lastName: "",
      token: "",
      loading: false,
      error: false,
    };
    const action = { type: "LOGIN_REQUEST_SUCCESS", login };
    const state = loginReducer(initialValue, action);
    console.log("state value...", state.loginSuccess);
    expect(state).toEqual({
      loginSuccess: true,
      role: "sadmin",
      user_id: "bingo",
      firstName: "bingo",
      lastName: "robie",
      token: "xyz...",
      loading: false,
      error: false,
    });
  });

  // //getting user from the api...
  // test(`Before getting all the buckets will set the loading to true...`, () => {
  //   const action = { type: "GET_ALL_BUCKET" };
  //   const state = bucketReducer(undefined, action);
  //   expect(state).toEqual({
  //     bktLoading: true,
  //     bktError: false,
  //     buckets: [],
  //   });
  // });

  // test(`after getting all the buckets will set the candidate with data...`, () => {
  //   const bucket = {};
  //   bucket.data = bucketData;
  //   const action = { type: "GET_ALL_BUCKET_SUCCESS", bucket };
  //   const state = bucketReducer(undefined, action);
  //   expect(state).toEqual({
  //     bktLoading: false,
  //     bktError: false,
  //     buckets: bucketData,
  //   });
  // });

  // test(`getting all the buckets failed will set the buckets with data [] and error -> true...`, () => {
  //   const action = { type: "GET_ALL_BUCKET_FAILURE" };
  //   const state = bucketReducer(undefined, action);
  //   expect(state).toEqual({
  //     bktLoading: false,
  //     bktError: true,
  //     buckets: [],
  //   });
  // });
});
