import {
  addIntern,
  addInternSuccess,
  addInternError,
  getAllIntern,
  getAllInternSuccess,
  getAllInternError,
} from "../../actions/intern";
import {
  ADD_INTERN,
  ADD_INTERN_SUCCESS,
  ADD_INTERN_ERROR,
  GET_ALL_INTERN,
  GET_ALL_INTERN_SUCCESS,
  GET_ALL_INTERN_ERROR,
} from "../../actions/action";

/*****
 * to test the intern modules...
 */

describe("Check for AddIntern...", () => {
  test("Check for Add Intern action 1...", () => {
    const intern = {
      firstName: "Robie",
      lastName: "Bingo",
      email: "bingo@gmail.com",
      phone: "1212121",
      address: "Address",
      city: "sample City",
      state: "sampleState",
      country: "sample Country",
      startDate: "08/12/2020",
      endDate: "09/12/2020",
      carrierGoal: "FullStack Developer",
      mentorName: "tam",
      techSupervisor: "tam",
      techSupport: "tam",
      internStatus: "true",
    };
    const x = addIntern(intern);
    expect(x).toEqual({
      type: ADD_INTERN,
      intern: intern,
    });
  });

  // to check how the input is coming... when input is there...
  test("Check for Add Intern with different inputs...", () => {
    const x = addIntern({
      firstName: "Robie",
      lastName: "Bingo",
      email: "bingo@gmail.com",
      phone: "1212121",
      address: "Address",
      city: "sample City",
    });
    expect(x).toEqual({
      type: ADD_INTERN,
      intern: {
        firstName: "Robie",
        lastName: "Bingo",
        email: "bingo@gmail.com",
        phone: "1212121",
        address: "Address",
        city: "sample City",
      },
    });
  });

  // to check how the input is coming... when input is there...
  test("Check for Add Intern Success in to the system with valid inputs...", () => {
    const x = addInternSuccess({
      firstName: "Robie",
      lastName: "Bingo",
      email: "bingo@gmail.com",
      phone: "1212121",
      address: "Address",
      city: "sample City",
      state: "sampleState",
      country: "sample Country",
      startDate: "08/12/2020",
      endDate: "09/12/2020",
      carrierGoal: "FullStack Developer",
      mentorName: "tam",
      techSupervisor: "tam",
      techSupport: "tam",
      internStatus: "true",
    });
    expect(x).toEqual({
      type: ADD_INTERN_SUCCESS,
      intern: {
        firstName: "Robie",
        lastName: "Bingo",
        email: "bingo@gmail.com",
        phone: "1212121",
        address: "Address",
        city: "sample City",
        state: "sampleState",
        country: "sample Country",
        startDate: "08/12/2020",
        endDate: "09/12/2020",
        carrierGoal: "FullStack Developer",
        mentorName: "tam",
        techSupervisor: "tam",
        techSupport: "tam",
        internStatus: "true",
      },
    });
  });

  test("Check for Add Intern Error...", () => {
    const x = addInternError({});
    expect(x).toEqual({
      type: ADD_INTERN_ERROR,
    });
  });
});

/***
 * to get all the intern from the database...
 */
describe(`Get Intern Module`, () => {
  it(`Check for Get Intern action`, () => {
    expect(getAllIntern({})).toEqual({
      type: GET_ALL_INTERN,
      intern: {},
    });
  });

  it(`Check for Get Intern with different inputs`, () => {
    const payload = {
      firstName: "Robie",
      lastName: "Bingo",
      email: "bingo@gmail.com",
      phone: "1212121",
      address: "Address",
      city: "sample City",
      state: "sampleState",
      country: "sample Country",
      startDate: "08/12/2020",
      endDate: "09/12/2020",
      carrierGoal: "FullStack Developer",
      mentorName: "tam",
      techSupervisor: "tam",
      techSupport: "tam",
      internStatus: "true",
    };
    expect(getAllIntern(payload)).toEqual({
      type: GET_ALL_INTERN,
      intern: payload,
    });
  });

  it(`Check for Get All Intern`, () => {
    let payload = {
      firstName: "Robie",
      lastName: "Bingo",
      email: "bingo@gmail.com",
      phone: "1212121",
      address: "Address",
      city: "sample City",
      state: "sampleState",
      country: "sample Country",
      startDate: "08/12/2020",
      endDate: "09/12/2020",
      carrierGoal: "FullStack Developer",
      mentorName: "tam",
      techSupervisor: "tam",
      techSupport: "tam",
      internStatus: "true",
    };
    expect(getAllInternSuccess(payload)).toEqual({
      type: GET_ALL_INTERN_SUCCESS,
      intern: payload,
    });
  });
  it(`Check for Get Intern Error...`, () => {
    let payload = { firstName: "bigbamboo", lastName: "gigantic..." };
    expect(getAllInternError(payload)).toEqual({
      type: GET_ALL_INTERN_ERROR,
    });
  });
});
