import {
  gettingTracking,
  addTracking,
  addTrackingSuccess,
  addTrackingError,
} from "../../actions/track";
import {
  ADD_INTERN_TRACKING,
  ADD_INTERN_TRACKING_SUCCESS,
  ADD_INTERN_TRACKING_ERROR,
  GET_ALL_INTERN_TRACKING,
  GET_ALL_INTERN_TRACKING_SUCCESS,
  GET_ALL_INTERN_TRACKING_ERROR,
} from "../../actions/action";

/*****
 * to test the tracking of intern is functioning correctly...
 */

describe("Checking tracking creation...Module", () => {
  test("Check for add tracking with no inputs...", () => {
    const x = addTracking({});
    expect(x).toEqual({
      type: ADD_INTERN_TRACKING,
      tracking: {},
    });
  });

  // to check how the input is coming... when input is there...
  test("Check for add Tracking with inputs...", () => {
    const x = addTracking({
      internName: "test tracking",
      prgmName: "test program Name",
      careerGoal: "tracking",
      deadlineDate: "08/13/2020",
      mentorName: "tracker",
      status: "active",
      techSupervisor: "tracker",
      trackingCreationDate: "08/13/2020",
      trackingUpdatedDate: "08/13/2020",
    });
    expect(x).toEqual({
      type: ADD_INTERN_TRACKING,
      tracking: {
        internName: "test tracking",
        prgmName: "test program Name",
        careerGoal: "tracking",
        deadlineDate: "08/13/2020",
        mentorName: "tracker",
        status: "active",
        techSupervisor: "tracker",
        trackingCreationDate: "08/13/2020",
        trackingUpdatedDate: "08/13/2020",
      },
    });
  });

  test("Check for add Tracking success...", () => {
    const x = addTrackingSuccess({
      internName: "test tracking",
      prgmName: "test program Name",
      careerGoal: "tracking",
      deadlineDate: "08/13/2020",
      mentorName: "tracker",
      status: "active",
      techSupervisor: "tracker",
      trackingCreationDate: "08/13/2020",
      trackingUpdatedDate: "08/13/2020",
    });
    expect(x).toEqual({
      type: ADD_INTERN_TRACKING_SUCCESS,
      tracking: {
        internName: "test tracking",
        prgmName: "test program Name",
        careerGoal: "tracking",
        deadlineDate: "08/13/2020",
        mentorName: "tracker",
        status: "active",
        techSupervisor: "tracker",
        trackingCreationDate: "08/13/2020",
        trackingUpdatedDate: "08/13/2020",
      },
    });
  });

  // to check when action fails. when input is there...
  test("Check for add tracking error...", () => {
    const x = addTrackingError({
      prgmName: "test Tracking Name",
      seqNo: "10",
      trackingName: "test Tracking Name",
      prgmNo: "11",
      trackingType: "high",
      detailedComments: "test detailed Comments",
      shrtDesc: "short Description",
      longDesc: "long Description",
      status: "active",
      trackingCreationDate: "08/13/2020",
      trackingUpdatedDate: "08/13/2020",
    });
    expect(x).toEqual({
      type: ADD_INTERN_TRACKING_ERROR,
    });
  });
});

/***
 * to get all the track from the database...
 */
describe(`Checking Tracking Retrieval...Module`, () => {
  it(`Check for get Tracking...`, () => {
    expect(gettingTracking.getInternTracking()).toEqual({
      type: GET_ALL_INTERN_TRACKING,
      tracking: {},
    });
  });

  it(`Check for get Tracking with proper Inputs...`, () => {
    const payload = {
      internName: "test tracking",
      prgmName: "test program Name",
      careerGoal: "tracking",
      deadlineDate: "08/13/2020",
      mentorName: "tracker",
      status: "active",
      techSupervisor: "tracker",
      trackingCreationDate: "08/13/2020",
      trackingUpdatedDate: "08/13/2020",
    };
    expect(gettingTracking.getInternTracking(payload)).toEqual({
      type: GET_ALL_INTERN_TRACKING,
      tracking: payload,
    });
  });

  it(`Check for get Tracking Success...`, () => {
    let payload = {
      internName: "test tracking",
      prgmName: "test program Name",
      careerGoal: "tracking",
      deadlineDate: "08/13/2020",
      mentorName: "tracker",
      status: "active",
      techSupervisor: "tracker",
      trackingCreationDate: "08/13/2020",
      trackingUpdatedDate: "08/13/2020",
    };
    expect(gettingTracking.getInternTrackingSuccess(payload)).toEqual({
      type: GET_ALL_INTERN_TRACKING_SUCCESS,
      tracking: payload,
    });
  });

  it(`Check for get Tracking Error`, () => {
    expect(gettingTracking.getInternTrackingError()).toEqual({
      type: GET_ALL_INTERN_TRACKING_ERROR,
    });
  });
});
