import { goalsReducer } from "../../reducers/goals";
import goalData from "./../fixtures/goalFixtures";

describe(`Goals functionality`, () => {
  test(`Should setup the default values for the Goals...`, () => {
    const state = goalsReducer(undefined, { type: "@@INIT" });
    expect(state).toEqual({
      goalLoading: false,
      goalError: false,
      goals: [],
    });
  });

  test(`Should change the state of loading to true before adding new Goal...`, () => {
    const goal = {};
    const action = { type: "ADD_GOAL", goal };
    const state = goalsReducer(undefined, action);
    expect(state).toEqual({
      goalLoading: true,
      goalError: false,
      goals: [],
    });
  });

  test(`Should Add the state with new goal...`, () => {
    const goal = {
      id: 5,
      prgmName: "Kafka",
      prgmLevel: "Level2",
      prgmScope: "Senior Developer",
      prgmShortDesc: "Prior Experiance Needed",
      prgmLongDesc: "-",
      prgmCreatedDate: "08/15/2020",
      prgmUpdatedDate: "08/20/2020",
      prgmStatusFlg: "Active",
    };
    const initialValue = {
      goalLoading: false,
      goalError: false,
      goals: goalData,
    };
    const action = { type: "ADD_GOAL_SUCCESS", goal };
    const state = goalsReducer(initialValue, action);
    expect(state).toEqual({
      goalError: false,
      goalLoading: false,
      goals: [...goalData, goal],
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

  test(`Before getting all the Goals will set the loading to true...`, () => {
    const action = { type: "GET_ALL_GOAL" };
    const state = goalsReducer(undefined, action);
    expect(state).toEqual({
      goalLoading: true,
      goalError: false,
      goals: [],
    });
  });

  test(`After getting all the goals will set the goals with data...`, () => {
    const goal = {};
    goal.data = goalData;
    const action = { type: "GET_ALL_GOAL_SUCCESS", goal };
    const state = goalsReducer(undefined, action);
    expect(state).toEqual({
      goalLoading: false,
      goalError: false,
      goals: [...goalData],
    });
  });

  test(`Getting all the Goal failed will set the intern with data [] and error -> true...`, () => {
    const action = { type: "GET_ALL_GOAL_ERROR" };
    const state = goalsReducer(undefined, action);
    expect(state).toEqual({
      goalLoading: false,
      goalError: true,
      goals: [],
    });
  });
});
