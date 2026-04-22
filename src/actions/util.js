import {
  MODAL_OPEN,
  MODAL_OPEN_SUCCESS,
  MODAL_OPEN_ERROR,
  GET_ALL_LOV,
  GET_ALL_LOV_SUCCESS,
  GET_ALL_LOV_ERROR,
  ADD_LOV,
  ADD_LOV_SUCCESS,
  ADD_LOV_ERROR,
  DELETE_LOV,
  DELETE_LOV_SUCCESS,
  DELETE_LOV_ERROR,
} from "./action";

export const openModal = ({ isOpen, initialVal, isView } = {}) => ({
  type: MODAL_OPEN,
  isOpen,
  initialVal,
  isView: isView !== undefined ? isView : false,
});

export const openModalSuccess = () => ({
  type: MODAL_OPEN_SUCCESS,
});

export const openModalFailure = () => ({
  type: MODAL_OPEN_ERROR,
});

export const viewLov = (payload = {}) => ({
  type: GET_ALL_LOV,
  lov: payload,
});
export const viewLovSuccess = (payload = {}) => ({
  type: GET_ALL_LOV_SUCCESS,
  lov: payload,
});
export const viewLovFailure = () => ({
  type: GET_ALL_LOV_ERROR,
});

//Add Lov...
export const addLov = (payload = {}) => ({
  type: ADD_LOV,
  lov: payload,
});

export const addLovSuccess = (payload = {}) => ({
  type: ADD_LOV_SUCCESS,
  lov: payload,
});

export const addLovFailure = (payload = {}) => ({
  type: ADD_LOV_ERROR,
  message: payload,
});

export const deleteLov = ({ lovId } = {}) => ({
  type: DELETE_LOV,
  lovId,
});

export const deleteLovSuccess = (payload = {}) => ({
  type: DELETE_LOV_SUCCESS,
  lovId: payload,
});

export const deleteLovFailure = (payload = {}) => ({
  type: DELETE_LOV_ERROR,
  lovId: payload,
});
