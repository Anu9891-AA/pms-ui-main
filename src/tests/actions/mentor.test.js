import {
  gettingMentor,
  addMentor,
  addMentorSuccess,
  addMentorError,
} from "../../actions/mentor";
import {
  ADD_MENTOR_MINUTES,
  ADD_MENTOR_MINUTES_SUCCESS,
  ADD_MENTOR_MINUTES_ERROR,
  GET_ALL_MENTOR_MINUTES,
  GET_ALL_MENTOR_MINUTES_SUCCESS,
  GET_ALL_MENTOR_MINUTES_ERROR,
} from "../../actions/action";

/*****
 * to test the Mentor is nothing but a Mentor Minutes page in screen...
 */

describe("Checking mentor creation...Module", () => {
  test("Check for add mentor with no inputs...", () => {
    const x = addMentor({});
    expect(x).toEqual({
      type: ADD_MENTOR_MINUTES,
      mentor: {},
    });
  });

  // to check how the input is coming... when input is there...
  test("Check for add Mentor with inputs...", () => {
    const x = addMentor({
      internName: "testIntern",
      date: "08/13/2020",
      shortDesc: "shortDesc",
      flag: "Active",
      longDesc: "testIntern Long Desc",
      menMinCreatedDate: "08/13/2020",
      menMinUpdatedDate: "08/13/2020",
      menMinStatusFlg: "Active",
    });
    expect(x).toEqual({
      type: ADD_MENTOR_MINUTES,
      mentor: {
        internName: "testIntern",
        date: "08/13/2020",
        shortDesc: "shortDesc",
        flag: "Active",
        longDesc: "testIntern Long Desc",
        menMinCreatedDate: "08/13/2020",
        menMinUpdatedDate: "08/13/2020",
        menMinStatusFlg: "Active",
      },
    });
  });

  test("Check for add mentor success...", () => {
    const x = addMentorSuccess({
      internName: "testIntern",
      date: "08/13/2020",
      shortDesc: "shortDesc",
      flag: "Active",
      longDesc: "testIntern Long Desc",
      menMinCreatedDate: "08/13/2020",
      menMinUpdatedDate: "08/13/2020",
      menMinStatusFlg: "Active",
    });
    expect(x).toEqual({
      type: ADD_MENTOR_MINUTES_SUCCESS,
      mentor: {
        internName: "testIntern",
        date: "08/13/2020",
        shortDesc: "shortDesc",
        flag: "Active",
        longDesc: "testIntern Long Desc",
        menMinCreatedDate: "08/13/2020",
        menMinUpdatedDate: "08/13/2020",
        menMinStatusFlg: "Active",
      },
    });
  });

  // to check when action fails. when input is there...
  test("Check for add mentor error...", () => {
    const x = addMentorError({
      internName: "testIntern",
      date: "08/13/2020",
      shortDesc: "shortDesc",
      flag: "Active",
      longDesc: "testIntern Long Desc",
      menMinCreatedDate: "08/13/2020",
      menMinUpdatedDate: "08/13/2020",
      menMinStatusFlg: "Active",
    });
    expect(x).toEqual({
      type: ADD_MENTOR_MINUTES_ERROR,
    });
  });
});

/***
 * to get all the users from the database...
 */
describe(`Checking Mentor Retrieval...Module`, () => {
  it(`Check for get Mentor...`, () => {
    expect(gettingMentor.getInternMentor()).toEqual({
      type: GET_ALL_MENTOR_MINUTES,
      mentor: {},
    });
  });

  it(`Check for get Mentor with proper Inputs...`, () => {
    const payload = {
      internName: "testIntern",
      date: "08/13/2020",
      shortDesc: "shortDesc",
      flag: "Active",
      longDesc: "testIntern Long Desc",
      menMinCreatedDate: "08/13/2020",
      menMinUpdatedDate: "08/13/2020",
      menMinStatusFlg: "Active",
    };
    expect(gettingMentor.getInternMentor(payload)).toEqual({
      type: GET_ALL_MENTOR_MINUTES,
      mentor: payload,
    });
  });

  it(`Check for get Mentor Success...`, () => {
    let payload = {
      internName: "testIntern",
      date: "08/13/2020",
      shortDesc: "shortDesc",
      flag: "Active",
      longDesc: "testIntern Long Desc",
      menMinCreatedDate: "08/13/2020",
      menMinUpdatedDate: "08/13/2020",
      menMinStatusFlg: "Active",
    };
    expect(gettingMentor.getInternMentorSuccess(payload)).toEqual({
      type: GET_ALL_MENTOR_MINUTES_SUCCESS,
      mentor: payload,
    });
  });

  it(`Check for get Mentor Error`, () => {
    expect(gettingMentor.getInternMentorError()).toEqual({
      type: GET_ALL_MENTOR_MINUTES_ERROR,
    });
  });
});
