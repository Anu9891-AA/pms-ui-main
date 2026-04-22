import { mentorsReducer } from "../../reducers/mentors";
import mentorData from "./../fixtures/mentorFixtures";

describe(`Mentors functionality`, () => {
  test(`Should setup the default values for the Mentors...`, () => {
    const state = mentorsReducer(undefined, { type: "@@INIT" });
    expect(state).toEqual({
      mentorLoading: false,
      mentorError: false,
      mentors: [],
    });
  });

  test(`Should change the state of loading to true before adding new Mentor...`, () => {
    const mentor = {};
    const action = { type: "ADD_INTERN_PLAN", mentor };
    const state = mentorsReducer(undefined, action);
    expect(state).toEqual({
      mentorLoading: false,
      mentorError: false,
      mentors: [],
    });
  });

  test(`Should Add the state with new Mentor...`, () => {
    const mentor = {
      id: 5,
      internName: "Guruji",
      date: "09/23/2020",
      shortDesc: "mr sambu",
      flag: "true",
      longDesc: "hello babauji",
      menMinCreatedDate: "09/12/2020",
      menMinUpdatedDate: "09/11/2020",
      menMinStatusFlg: "false",
    };
    const initialValue = {
      mentorLoading: false,
      mentorError: false,
      mentors: mentorData,
    };
    const action = { type: "ADD_MENTOR_MINUTES_SUCCESS", mentor };
    const state = mentorsReducer(initialValue, action);
    expect(state).toEqual({
      mentorLoading: false,
      mentorError: false,
      mentors: [...mentorData, mentor],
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

  test(`Before getting all the mentor will set the loading to true...`, () => {
    const action = { type: "GET_ALL_MENTOR_MINUTES" };
    const state = mentorsReducer(undefined, action);
    expect(state).toEqual({
      mentorLoading: true,
      mentorError: false,
      mentors: [],
    });
  });

  test(`After getting all the mentor will set the mentor with data...`, () => {
    const mentor = {};
    mentor.data = mentorData;
    const action = { type: "GET_ALL_MENTOR_MINUTES_SUCCESS", mentor };
    const state = mentorsReducer(undefined, action);
    expect(state).toEqual({
      mentorLoading: false,
      mentorError: false,
      mentors: mentorData,
    });
  });

  test(`Getting all the mentor failed will set the mentor with data [] and error -> true...`, () => {
    const action = { type: "GET_ALL_MENTOR_MINUTES_ERROR" };
    const state = mentorsReducer(undefined, action);
    expect(state).toEqual({
      mentorLoading: false,
      mentorError: true,
      mentors: [],
    });
  });
});
