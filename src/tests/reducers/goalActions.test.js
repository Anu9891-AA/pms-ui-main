import { goalActionsReducer } from "../../reducers/goalActions";
import goalActionData from "../fixtures/activityFixtures";

describe(`Activity functionality`, () => {
  test(`Should setup the default values for the Activity...`, () => {
    const state = goalActionsReducer(undefined, { type: "@@INIT" });
    expect(state).toEqual({
      goalActionLoading: false,
      goalActionError: false,
      goalActions: [],
    });
  });

  //before adding the candidate setting the loading to true...
  test(`Should change the state of loading to true before adding new Action...`, () => {
    const goalAction = {};
    const action = { type: "ADD_ACTION", goalAction };
    const state = goalActionsReducer(undefined, action);
    expect(state).toEqual({
      goalActionLoading: true,
      goalActionError: false,
      goalActions: [],
    });
  });

  test(`Should Add the state with new Action...`, () => {
    const goalAction = {
      id: 5,
      prgmName: "Jre Installation",
      seqNo: 2,
      goalActionName: "environment setup",
      prgmNo: 1,
      goalActionType: "env setup",
      detailedComments: "Setting up the environment",
      shrtDesc: "",
      longDesc: "",
      status: "",
      goalActionCreationDate: "08/15/2020",
      goalActionUpdatedDate: "08/15/2020",
    };
    const initialValue = {
      goalActionLoading: false,
      goalActionError: false,
      goalActions: goalActionData,
    };
    const action = { type: "ADD_ACTION_SUCCESS", goalAction };
    const state = goalActionsReducer(initialValue, action);
    expect(state).toEqual({
      goalActionLoading: false,
      goalActionError: false,
      goalActions: [...goalActionData, goalAction],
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

  test(`Before getting all the Action for Goal will set the loading to true...`, () => {
    const action = { type: "GET_ALL_ACTION" };
    const state = goalActionsReducer(undefined, action);
    expect(state).toEqual({
      goalActionLoading: true,
      goalActionError: false,
      goalActions: [],
    });
  });

  test(`After getting all the Action for goal will set the Actions with data...`, () => {
    const goalAction = {};
    goalAction.data = goalActionData;
    const action = { type: "GET_ALL_ACTION_SUCCESS", goalAction };
    const state = goalActionsReducer(undefined, action);
    expect(state).toEqual({
      goalActionLoading: false,
      goalActionError: false,
      goalActions: goalActionData,
    });
  });

  test(`Getting all the Action failed will set the intern with data [] and error -> true...`, () => {
    const action = { type: "GET_ALL_ACTION_ERROR" };
    const state = goalActionsReducer(undefined, action);
    expect(state).toEqual({
      goalActionLoading: false,
      goalActionError: true,
      goalActions: [],
    });
  });
});
