import { utilReducer } from "../../reducers/utils";

describe(`Util functionality`, () => {
  test(`Should setup the default values for the Util...`, () => {
    const state = utilReducer(undefined, { type: "@@INIT" });
    expect(state).toEqual({
      isOpen: false,
      initialVal: {},
      isView: false,
    });
  });

  test(`Should update the state with new Initial Values...`, () => {
    const util = {};
    const initialValue = {
      isOpen: false,
      initialVal: {},
      isView: false,
    };
    const action = {
      type: "MODAL_OPEN",
      isOpen: false,
      initialVal: {
        firstName: "bingo",
        lastName: "robie",
        location: "Manchester...",
      },
      isView: false,
    };
    const state = utilReducer(initialValue, action);
    expect(state).toEqual({
      isOpen: false,
      initialVal: {
        firstName: "bingo",
        lastName: "robie",
        location: "Manchester...",
      },
      isView: false,
    });
  });
});
