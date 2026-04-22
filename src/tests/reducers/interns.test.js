import { internReducer } from "../../reducers/interns";
import internData from "./../fixtures/internFixtures";

describe(`Intern functionality`, () => {
  test(`Should setup the default values for the Intern...`, () => {
    const state = internReducer(undefined, { type: "@@INIT" });
    expect(state).toEqual({
      intLoading: false,
      intError: false,
      interns: [],
    });
  });

  test(`Should change the state of loading to true before adding new intern...`, () => {
    const intern = {};
    const action = { type: "ADD_INTERN", intern };
    const state = internReducer(undefined, action);
    expect(state).toEqual({
      intLoading: true,
      intError: false,
      interns: [],
    });
  });

  test(`Should Add the state with new Intern...`, () => {
    const intern = {
      firstName: "test",
      lastName: "test",
      email: "test@gmail.com",
      phone: "08/15/2020",
      role: "testUsers",
      address: "local Address",
      city: "Mckinna",
      state: "Michigan",
      country: "US",
      startDate: "08/20/2020",
      endDate: "09/20/2020",
      carrierGoal: "Boxer",
      mentorName: "boc",
      techSupervisor: "box",
      techSupport: "box",
      internStatus: "active",
      createdBy: "08/20/2020",
      updatedBy: "08/20/2020",
    };
    const initialValue = {
      intLoading: false,
      intError: false,
      interns: internData,
    };
    const action = { type: "ADD_INTERN_SUCCESS", intern };
    const state = internReducer(initialValue, action);
    expect(state).toEqual({
      intLoading: false,
      intError: false,
      interns: [...internData, intern],
    });
  });

  // test(`Should update Intern with updated Values...`, () => {
  //   const intern = {
  //     firstName: "test",
  //     lastName: "test",
  //     email: "test@gmail.com",
  //     phone: "08/15/2020",
  //     role: "testUsers",
  //     address: "local Address",
  //     city: "Mckinna",
  //     state: "Michigan",
  //     country: "US",
  //     startDate: "08/20/2020",
  //     endDate: "09/20/2020",
  //     carrierGoal: "Boxer",
  //     mentorName: "boc",
  //     techSupervisor: "box",
  //     techSupport: "box",
  //     internStatus: "active",
  //     createdBy: "08/20/2020",
  //     updatedBy: "08/20/2020",
  //   };
  //   const initialValue = {
  //     intLoading: false,
  //     intError: false,
  //     interns: internData,
  //   };
  //   const action = { type: "ADD_INTERN_SUCCESS", intern };
  //   const state = internReducer(initialValue, action);
  //   const action = { type: "UPDATE_INTERN_SUCCESS", intern };
  //   const state = internReducer(state, action);
  //   expect(state).toEqual({
  //     intLoading: false,
  //     intError: false,
  //     interns: [...internData, intern],
  //   });
  // });

  test(`Before getting all the interns will set the loading to true...`, () => {
    const action = { type: "GET_ALL_INTERN" };
    const state = internReducer(undefined, action);
    expect(state).toEqual({
      intLoading: true,
      intError: false,
      interns: [],
    });
  });

  test(`After getting all the interns will set the intern with data...`, () => {
    const intern = {};
    intern.data = internData;
    const action = { type: "GET_ALL_INTERN_SUCCESS", intern };
    const state = internReducer(undefined, action);
    expect(state).toEqual({
      intLoading: false,
      intError: false,
      interns: internData,
    });
  });

  test(`Getting all the Intern failed will set the intern with data [] and error -> true...`, () => {
    const action = { type: "GET_ALL_INTERN_ERROR" };
    const state = internReducer(undefined, action);
    expect(state).toEqual({
      intLoading: false,
      intError: true,
      interns: [],
    });
  });
});
