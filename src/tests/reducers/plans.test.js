import { internPlanReducer } from "../../reducers/plans";
import planData from "./../fixtures/planFixtures";

describe(`Intern Plan functionality`, () => {
  test(`Should setup the default values for the Intern Plan...`, () => {
    const state = internPlanReducer(undefined, { type: "@@INIT" });
    expect(state).toEqual({
      internPlanLoading: false,
      internPlanError: false,
      internsPlan: [],
    });
  });

  test(`Should change the state of loading to true before adding new plan...`, () => {
    const internPlan = {};
    const action = { type: "ADD_INTERN_PLAN", internPlan };
    const state = internPlanReducer(undefined, action);
    expect(state).toEqual({
      internPlanLoading: true,
      internPlanError: false,
      internsPlan: [],
    });
  });

  test(`Should Add the state with new Intern...`, () => {
    const internPlan = {
      id: 5,
      internName: "bamu",
      prgmName: "J2EE",
      careerGoal: "J2EE Programmer",
      deadlineDate: "08/24/2020",
      mentorName: "Varun",
      status: "Active",
      techSupervisor: "Varun Kumar",
      internPlanCreationDate: "09/24/2020",
      internPlanUpdatedDate: "09/23/2020",
      detailedComments: "working hard...",
    };
    const initialValue = {
      internPlanLoading: false,
      internPlanError: false,
      internsPlan: planData,
    };
    const action = { type: "ADD_INTERN_PLAN_SUCCESS", internPlan };
    const state = internPlanReducer(initialValue, action);
    expect(state).toEqual({
      internPlanLoading: false,
      internPlanError: false,
      internsPlan: [...planData, internPlan],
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

  test(`Before getting all the internsPlan will set the loading to true...`, () => {
    const action = { type: "GET_ALL_INTERN_PLAN" };
    const state = internPlanReducer(undefined, action);
    expect(state).toEqual({
      internPlanLoading: true,
      internPlanError: false,
      internsPlan: [],
    });
  });

  test(`After getting all the internPlan will set the internPlan with data...`, () => {
    const internPlan = {};
    internPlan.data = planData;
    const action = { type: "GET_ALL_INTERN_PLAN_SUCCESS", internPlan };
    const state = internPlanReducer(undefined, action);
    expect(state).toEqual({
      internPlanLoading: false,
      internPlanError: false,
      internsPlan: planData,
    });
  });

  test(`Getting all the InternPlan failed will set the internPlan with data [] and error -> true...`, () => {
    const action = { type: "GET_ALL_INTERN_PLAN_ERROR" };
    const state = internPlanReducer(undefined, action);
    expect(state).toEqual({
      internPlanLoading: false,
      internPlanError: true,
      internsPlan: [],
    });
  });
});
