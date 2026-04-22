import { gettingInternPlan, addingInternPlan } from "../../actions/plan";
import {
  ADD_INTERN_PLAN,
  ADD_INTERN_PLAN_SUCCESS,
  ADD_INTERN_PLAN_ERROR,
  GET_ALL_INTERN_PLAN,
  GET_ALL_INTERN_PLAN_SUCCESS,
  GET_ALL_INTERN_PLAN_ERROR,
} from "../../actions/action";

/*****
 * to test the intern planning of intern is functioning correctly...
 */

describe("Checking Intern planning creation...Module", () => {
  test("Check for add intern planning with no inputs...", () => {
    const x = addingInternPlan.addInternPlan({});
    expect(x).toEqual({
      type: ADD_INTERN_PLAN,
      internPlan: {},
    });
  });

  // to check how the input is coming... when input is there...
  test("Check for add Tracking with inputs...", () => {
    const x = addingInternPlan.addInternPlan({
      internName: "test intern planning",
      prgmName: "test program Name",
      careerGoal: "intern planning",
      deadlineDate: "08/13/2020",
      mentorName: "tracker",
      status: "active",
      techSupervisor: "tracker",
      internPlanCreationDate: "08/13/2020",
      internPlanUpdatedDate: "08/13/2020",
      detailedComments: "detailed Comments...",
    });
    expect(x).toEqual({
      type: ADD_INTERN_PLAN,
      internPlan: {
        internName: "test intern planning",
        prgmName: "test program Name",
        careerGoal: "intern planning",
        deadlineDate: "08/13/2020",
        mentorName: "tracker",
        status: "active",
        techSupervisor: "tracker",
        internPlanCreationDate: "08/13/2020",
        internPlanUpdatedDate: "08/13/2020",
        detailedComments: "detailed Comments...",
      },
    });
  });

  test("Check for add Tracking success...", () => {
    const x = addingInternPlan.addInternPlanSuccess({
      internName: "test intern planning",
      prgmName: "test program Name",
      careerGoal: "intern planning",
      deadlineDate: "08/13/2020",
      mentorName: "tracker",
      status: "active",
      techSupervisor: "tracker",
      internPlanCreationDate: "08/13/2020",
      internPlanUpdatedDate: "08/13/2020",
      detailedComments: "detailed Comments...",
    });
    expect(x).toEqual({
      type: ADD_INTERN_PLAN_SUCCESS,
      internPlan: {
        internName: "test intern planning",
        prgmName: "test program Name",
        careerGoal: "intern planning",
        deadlineDate: "08/13/2020",
        mentorName: "tracker",
        status: "active",
        techSupervisor: "tracker",
        internPlanCreationDate: "08/13/2020",
        internPlanUpdatedDate: "08/13/2020",
        detailedComments: "detailed Comments...",
      },
    });
  });

  // to check when action fails. when input is there...
  test("Check for add Intern planning error...", () => {
    const x = addingInternPlan.addInternPlanError({
      internName: "test intern planning",
      prgmName: "test program Name",
      careerGoal: "intern planning",
      deadlineDate: "08/13/2020",
      mentorName: "tracker",
      status: "active",
      techSupervisor: "tracker",
      internPlanCreationDate: "08/13/2020",
      internPlanUpdatedDate: "08/13/2020",
      detailedComments: "detailed Comments...",
    });
    expect(x).toEqual({
      type: ADD_INTERN_PLAN_ERROR,
    });
  });
});

/***
 * to get all the track from the database...
 */
describe(`Checking Intern Planning Retrieval...Module`, () => {
  it(`Check for get Intern Planning...`, () => {
    expect(gettingInternPlan.getInternPlan()).toEqual({
      type: GET_ALL_INTERN_PLAN,
      internPlan: {},
    });
  });

  it(`Check for get Intern Planning with proper Inputs...`, () => {
    const payload = {
      internName: "test intern planning",
      prgmName: "test program Name",
      careerGoal: "intern planning",
      deadlineDate: "08/13/2020",
      mentorName: "tracker",
      status: "active",
      techSupervisor: "tracker",
      internPlanCreationDate: "08/13/2020",
      internPlanUpdatedDate: "08/13/2020",
      detailedComments: "detailed Comments...",
    };
    expect(gettingInternPlan.getInternPlan(payload)).toEqual({
      type: GET_ALL_INTERN_PLAN,
      internPlan: payload,
    });
  });

  it(`Check for get Intern Planning Success...`, () => {
    let payload = {
      internName: "test intern planning",
      prgmName: "test program Name",
      careerGoal: "intern planning",
      deadlineDate: "08/13/2020",
      mentorName: "tracker",
      status: "active",
      techSupervisor: "tracker",
      internPlanCreationDate: "08/13/2020",
      internPlanUpdatedDate: "08/13/2020",
      detailedComments: "detailed Comments...",
    };
    expect(gettingInternPlan.getInternPlanSuccess(payload)).toEqual({
      type: GET_ALL_INTERN_PLAN_SUCCESS,
      internPlan: payload,
    });
  });

  it(`Check for get Intern Planning Error`, () => {
    expect(gettingInternPlan.getInternPlanError()).toEqual({
      type: GET_ALL_INTERN_PLAN_ERROR,
    });
  });
});
