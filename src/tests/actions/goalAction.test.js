import { gettingAllAction, addingAction } from "../../actions/goalAction";
import {
  ADD_ACTION,
  ADD_ACTION_SUCCESS,
  ADD_ACTION_ERROR,
  GET_ALL_ACTION,
  GET_ALL_ACTION_SUCCESS,
  GET_ALL_ACTION_ERROR,
} from "../../actions/action";

/*****
 * to test the Activity is nothing but a Activity page in screen...
 */

describe("Checking activity creation...Module", () => {
  test("Check for add activity with no inputs...", () => {
    const x = addingAction.addAction({});
    expect(x).toEqual({
      type: ADD_ACTION,
      goalAction: {},
    });
  });

  // to check how the input is coming... when input is there...
  test("Check for add Activity with inputs...", () => {
    const x = addingAction.addAction({
      prgmName: "test Activity Name",
      seqNo: "10",
      activityName: "test Activity Name",
      prgmNo: "11",
      activityType: "high",
      detailedComments: "test detailed Comments",
      shrtDesc: "short Description",
      longDesc: "long Description",
      status: "active",
      activityCreationDate: "08/13/2020",
      activityUpdatedDate: "08/13/2020",
    });
    expect(x).toEqual({
      type: ADD_ACTION,
      goalAction: {
        prgmName: "test Activity Name",
        seqNo: "10",
        activityName: "test Activity Name",
        prgmNo: "11",
        activityType: "high",
        detailedComments: "test detailed Comments",
        shrtDesc: "short Description",
        longDesc: "long Description",
        status: "active",
        activityCreationDate: "08/13/2020",
        activityUpdatedDate: "08/13/2020",
      },
    });
  });

  test("Check for add Activity success...", () => {
    const x = addingAction.addActionSuccess({
      prgmName: "test Activity Name",
      seqNo: "10",
      activityName: "test Activity Name",
      prgmNo: "11",
      activityType: "high",
      detailedComments: "test detailed Comments",
      shrtDesc: "short Description",
      longDesc: "long Description",
      status: "active",
      activityCreationDate: "08/13/2020",
      activityUpdatedDate: "08/13/2020",
    });
    expect(x).toEqual({
      type: ADD_ACTION_SUCCESS,
      goalAction: {
        prgmName: "test Activity Name",
        seqNo: "10",
        activityName: "test Activity Name",
        prgmNo: "11",
        activityType: "high",
        detailedComments: "test detailed Comments",
        shrtDesc: "short Description",
        longDesc: "long Description",
        status: "active",
        activityCreationDate: "08/13/2020",
        activityUpdatedDate: "08/13/2020",
      },
    });
  });

  // to check when action fails. when input is there...
  test("Check for add activity error...", () => {
    const x = addingAction.addActionError({
      prgmName: "test Activity Name",
      seqNo: "10",
      activityName: "test Activity Name",
      prgmNo: "11",
      activityType: "high",
      detailedComments: "test detailed Comments",
      shrtDesc: "short Description",
      longDesc: "long Description",
      status: "active",
      activityCreationDate: "08/13/2020",
      activityUpdatedDate: "08/13/2020",
    });
    expect(x).toEqual({
      type: ADD_ACTION_ERROR,
    });
  });
});

/***
 * to get all the users from the database...
 */
describe(`Checking Activity Retrieval...Module`, () => {
  it(`Check for get Activity...`, () => {
    expect(gettingAllAction.getAllAction()).toEqual({
      type: GET_ALL_ACTION,
      goalAction: {},
    });
  });

  it(`Check for get Activity with proper Inputs...`, () => {
    const payload = {
      prgmName: "test Activity Name",
      seqNo: "10",
      activityName: "test Activity Name",
      prgmNo: "11",
      activityType: "high",
      detailedComments: "test detailed Comments",
      shrtDesc: "short Description",
      longDesc: "long Description",
      status: "active",
      activityCreationDate: "08/13/2020",
      activityUpdatedDate: "08/13/2020",
    };
    expect(gettingAllAction.getAllAction(payload)).toEqual({
      type: GET_ALL_ACTION,
      goalAction: payload,
    });
  });

  it(`Check for get Activity Success...`, () => {
    let payload = {
      prgmName: "test Activity Name",
      seqNo: "10",
      activityName: "test Activity Name",
      prgmNo: "11",
      activityType: "high",
      detailedComments: "test detailed Comments",
      shrtDesc: "short Description",
      longDesc: "long Description",
      status: "active",
      activityCreationDate: "08/13/2020",
      activityUpdatedDate: "08/13/2020",
    };
    expect(gettingAllAction.getAllActionSuccess(payload)).toEqual({
      type: GET_ALL_ACTION_SUCCESS,
      goalAction: payload,
    });
  });

  it(`Check for get Activity Error`, () => {
    expect(gettingAllAction.getAllActionError()).toEqual({
      type: GET_ALL_ACTION_ERROR,
    });
  });
});
