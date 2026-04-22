import { applyMiddleware, combineReducers, compose, createStore } from "redux";
import createSagaMiddleware from "redux-saga";
import { loginReducer } from "./../reducers/logins";
import { userReducer } from "./../reducers/users";
import { internReducer } from "./../reducers/interns";
import { goalReducer } from "./../reducers/goals";
import { internGoalReducer } from "./../reducers/goalInterns";
import { planReducer } from "./../reducers/plans";
import { internPlanReducer } from "./../reducers/planInterns";
import { goalActionReducer } from "./../reducers/goalActions";
import { internActionReducer } from "./../reducers/goalActionInterns";
import { remainderReducer } from "./../reducers/remainders";
import { mentorReducer } from "./../reducers/mentors";
import { utilReducer } from "./../reducers/utils";
import { manageInternReducer } from "./../reducers/manageInterns";
import { questionReducer } from "./../reducers/questions";
import rootSaga from "./../saga/index";
import { userLoginError } from "../actions/login";

let composeEnhancers = compose;
const sagaMiddleware = createSagaMiddleware();
const middleware = [sagaMiddleware];
const enhancers = [applyMiddleware(...middleware)];

if (process.env.NODE_ENV !== "production" && typeof window === "object") {
  /* eslint-disable no-underscore-dangle */
  if (window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__)
    composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__({});

  // NOTE: Uncomment the code below to restore support for Redux Saga
  // Dev Tools once it supports redux-saga version 1.x.x
  // if (window.__SAGA_MONITOR_EXTENSION__)
  //   reduxSagaMonitorOptions = {
  //     sagaMonitor: window.__SAGA_MONITOR_EXTENSION__,
  //   };
  /* eslint-enable */
}

export default () => {
  const appReducer = combineReducers({
    login: loginReducer,
    intern: internReducer,
    user: userReducer,
    goal: goalReducer,
    plan: planReducer,
    question: questionReducer,
    action: goalActionReducer,
    internGoal: internGoalReducer,
    internPlan: internPlanReducer,
    internAction: internActionReducer,
    mentor: mentorReducer,
    manageIntern: manageInternReducer,
    remainder: remainderReducer,
    util: utilReducer,
  });

  const rootReducer = (state, action) => {
    if (action.type === "LOGOUT_REQUEST") {
      state = undefined;
    }
    return appReducer(state, action);
  };
  const store = createStore(rootReducer, composeEnhancers(...enhancers));
  sagaMiddleware.run(rootSaga);

  return store;
};
