/***
 * type: Action(Remainder)
 * Operations : addRemainder, updateRemainder,getAllRemainder, deleteRemainder
 */

import {
  ADD_REMAINDER,
  ADD_REMAINDER_SUCCESS,
  ADD_REMAINDER_ERROR,
  GET_ALL_REMAINDER,
  GET_ALL_REMAINDER_SUCCESS,
  GET_ALL_REMAINDER_ERROR,
  TRIGGER_REMAINDER,
} from "./action";

//create Remainder
export const addRemainder = (payload = {}) => ({
  type: ADD_REMAINDER,
  remainder: payload,
});

export const addRemainderSuccess = (payload = {}) => ({
  type: ADD_REMAINDER_SUCCESS,
  remainder: payload,
});

export const addRemainderError = () => ({
  type: ADD_REMAINDER_ERROR,
});

export const addingRemainder = {
  addRemainder,
  addRemainderSuccess,
  addRemainderError,
};

//getRemainder
export const getAllRemainder = (payload = {}) => ({
  type: GET_ALL_REMAINDER,
  remainder: payload,
});

export const getAllRemainderSuccess = (payload = {}) => ({
  type: GET_ALL_REMAINDER_SUCCESS,
  remainder: payload,
});

export const getAllRemainderError = (payload = {}) => ({
  type: GET_ALL_REMAINDER_ERROR,
  remainder: payload,
});

export const gettingRemainder = {
  getAllRemainder,
  getAllRemainderSuccess,
  getAllRemainderError,
};

export const triggerRemainder = (payload = {}) => ({
  type: TRIGGER_REMAINDER,
});

//update Remainder
// export const updateRemainder = (Remainderid, payload = {}) => ({
//   type: UPDATE_Remainder,
//   Remainderid,
//   remainder: payload,
// });

// export const updateRemainderSuccess = (Remainderid, payload = {}) => ({
//   type: UPDATE_Remainder_SUCCESS,
//   Remainderid,
//   remainder: payload,
// });

// export const updateRemainderError = (Remainderid, payload = {}) => ({
//   type: UPDATE_Remainder_ERROR,
//   Remainderid,
//   remainder: payload,
// });

// export const updatingRemainder = {
//   updateRemainder,
//   updateRemainderSuccess,
//   updateRemainderError,
// };

// //delete Remainder
// export const deleteRemainder = (Remainderid = {}) => ({
//   type: DELETE_Remainder,
//   Remainderid,
// });

// export const deleteRemainderSuccess = (Remainderid, payload = {}) => ({
//   type: DELETE_Remainder_SUCCESS,
//   Remainderid,
//   remainder: payload,
// });

// export const deleteRemainderError = (Remainderid, payload = {}) => ({
//   type: DELETE_Remainder_ERROR,
// });

// export const deletingRemainder = {
//   deleteRemainder,
//   deleteRemainderSuccess,
//   deleteRemainderError,
// };
