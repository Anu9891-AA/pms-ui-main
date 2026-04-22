import {
  gettingGoal,
  addGoal,
  addGoalSuccess,
  addGoalError,
} from "../../actions/goal";
import {
  GET_ALL_GOAL,
  GET_ALL_GOAL_SUCCESS,
  GET_ALL_GOAL_ERROR,
  ADD_GOAL,
  ADD_GOAL_SUCCESS,
  ADD_GOAL_ERROR,
} from "../../actions/action";

/*****
 * to test the Goal is nothing but a program page in screen...
 */

describe("Create Goal Module...validation", () => {
  test("Triggering the action...", () => {
    const x = addGoal({});
    expect(x).toEqual({
      type: ADD_GOAL,
      goal: {},
    });
  });

  // to check how the input is coming... when input is there...
  test("Triggering the same action with different inputs...", () => {
    const x = addGoal({
      prgmName: "testGoal",
      prgmLevel: "testLevel",
      prgmScope: "testScope",
      prgmShortDesc: "testshrtDesc",
      prgmLongDesc: "testLongDesc",
      prgmCreatedDate: "08/12/2020",
      prgmUpdatedDate: "09/12/2020",
      prgmStatusFlg: "true",
    });
    expect(x).toEqual({
      type: ADD_GOAL,
      goal: {
        prgmName: "testGoal",
        prgmLevel: "testLevel",
        prgmScope: "testScope",
        prgmShortDesc: "testshrtDesc",
        prgmLongDesc: "testLongDesc",
        prgmCreatedDate: "08/12/2020",
        prgmUpdatedDate: "09/12/2020",
        prgmStatusFlg: "true",
      },
    });
  });

  test("created new Goal successfully to the system with valid inputs...", () => {
    const x = addGoalSuccess({
      prgmName: "testGoal",
      prgmLevel: "testLevel",
      prgmScope: "testScope",
      prgmShortDesc: "testshrtDesc",
      prgmLongDesc: "testLongDesc",
      prgmCreatedDate: "08/12/2020",
      prgmUpdatedDate: "09/12/2020",
      prgmStatusFlg: "true",
    });
    expect(x).toEqual({
      type: ADD_GOAL_SUCCESS,
      goal: {
        prgmName: "testGoal",
        prgmLevel: "testLevel",
        prgmScope: "testScope",
        prgmShortDesc: "testshrtDesc",
        prgmLongDesc: "testLongDesc",
        prgmCreatedDate: "08/12/2020",
        prgmUpdatedDate: "09/12/2020",
        prgmStatusFlg: "true",
      },
    });
  });

  // to check when action fails. when input is there...
  test("Triggering the same action with different inputs...", () => {
    const x = addGoalError({
      firstName: "aravind",
      lastName: "Murugesan",
    });
    expect(x).toEqual({
      type: ADD_GOAL_ERROR,
    });
  });
});

/***
 * to get all the users from the database...
 */
describe(`Getting Intern the Goal Module`, () => {
  it(`Triggering the getAllGoal action`, () => {
    expect(gettingGoal.getAllGoal()).toEqual({
      type: GET_ALL_GOAL,
      goal: {},
    });
  });

  it(`Check Intern Goal with correct inputs`, () => {
    const payload = {
      prgmName: "testGoal",
      prgmLevel: "testLevel",
      prgmScope: "testScope",
      prgmShortDesc: "testshrtDesc",
      prgmLongDesc: "testLongDesc",
      prgmCreatedDate: "08/12/2020",
      prgmUpdatedDate: "09/12/2020",
      prgmStatusFlg: "true",
    };
    expect(gettingGoal.getAllGoal(payload)).toEqual({
      type: GET_ALL_GOAL,
      goal: payload,
    });
  });

  it(`Check for getInternalGoalSuccess with proper inputs`, () => {
    let payload = { firstName: "bigbamboo", lastName: "gigantic..." };
    expect(gettingGoal.getAllGoalSuccess(payload)).toEqual({
      type: GET_ALL_GOAL_SUCCESS,
      goal: payload,
    });
  });

  it(`Check for getInternGoalError`, () => {
    expect(gettingGoal.getAllGoalError()).toEqual({
      type: GET_ALL_GOAL_ERROR,
      goal: {},
    });
  });
});
