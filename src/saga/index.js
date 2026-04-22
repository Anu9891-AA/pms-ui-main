import { all } from "redux-saga/effects";
import {
  addUserActionWatcher,
  getUserActionWatcher,
  deleteUserWatcher,
} from "./user-saga";
import {
  addGoalWatcher,
  getAllGoalWatcher,
  deleteGoalWatcher,
} from "./goal-saga";
import {
  getAllInternGoalWatcher,
  getAllInternGoalByInternWatcher,
  addInternGoalWatcher,
} from "./goalIntern-saga";
import {
  addGoalActionWatcher,
  getAllGoalActionWatcher,
  deleteGoalActionWatcher,
} from "./goalAction-saga";
import {
  getAllInternGoalActionWatcher,
  getAllInternGoalActionByInternIdWatcher,
  addInternGoalActionWatcher,
} from "./goalActionIntern-saga";

import {
  getAllPlanWatcher,
  addPlanWatcher,
  deletePlanWatcher,
} from "./plan-saga";
import {
  getAllInternPlanWatcher,
  getAllInternPlanByInternIdWatcher,
  addInternPlanWatcher,
} from "./planIntern-saga";
import {
  addInternActionWatcher,
  getAllInternActionWatcher,
  deleteInternWatcher,
} from "./intern-saga";
import { loginActionWatcher } from "./login-saga";

import {
  addMentorWatcher,
  getAllMentorByInternWatcher,
  getAllMentorWatcher,
  deleteMentorWatcher,
} from "./mentor-saga";

import {
  getAllManageInternGoalWatcher,
  getAllManageInternPlanWatcher,
  getAllManageInternActionWatcher,
  getAllManageInternMentorWatcher,
  updateInternMentorWatcher,
  deleteInternGoalWatcher,
  deleteInternPlanWatcher,
  deleteInternActionWatcher,
} from "./manageIntern-saga.js";

import { addLovWatcher, getAllLovWatcher, deleteLovWatcher } from "./util-saga";
import {
  getAllQuestionWatcher,
  addQuestionWatcher,
  deleteQuestionWatcher,
} from "./question-saga";

import { triggerRemainderWatcher } from "./remainder-saga";

export default function* rootSaga() {
  yield all([
    loginActionWatcher(),

    addUserActionWatcher(),
    getUserActionWatcher(),
    deleteUserWatcher(),

    addInternActionWatcher(),
    getAllInternActionWatcher(),
    deleteInternWatcher(),

    addGoalWatcher(),
    getAllGoalWatcher(),
    deleteGoalWatcher(),

    addGoalActionWatcher(),
    deleteGoalActionWatcher(),

    getAllGoalActionWatcher(),

    getAllPlanWatcher(),
    addPlanWatcher(),
    deletePlanWatcher(),

    //lov
    addLovWatcher(),
    getAllLovWatcher(),
    deleteLovWatcher(),

    //getting all goals.
    getAllInternGoalWatcher(),
    getAllInternGoalByInternWatcher(),

    //getting all plan...
    getAllInternPlanWatcher(),
    getAllInternPlanByInternIdWatcher(),
    addInternPlanWatcher(),

    //to get all goal Action...
    getAllInternGoalActionWatcher(),
    //to get all Activity by internId...
    getAllInternGoalActionByInternIdWatcher(),

    addInternGoalActionWatcher(),
    addInternGoalWatcher(),

    //getting all the mento information
    getAllMentorByInternWatcher(),
    getAllMentorWatcher(),

    //adding/deleting the mentor information to the system...
    addMentorWatcher(),
    deleteMentorWatcher(),

    //manageIntern...
    getAllManageInternGoalWatcher(),
    getAllManageInternPlanWatcher(),
    getAllManageInternActionWatcher(),
    getAllManageInternMentorWatcher(),
    updateInternMentorWatcher(),
    deleteInternGoalWatcher(),
    deleteInternPlanWatcher(),
    deleteInternActionWatcher(),
    //remaindinder...
    triggerRemainderWatcher(),

    //qBank...
    getAllQuestionWatcher(),
    addQuestionWatcher(),
    deleteQuestionWatcher(),
  ]);
}
