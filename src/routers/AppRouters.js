import Tooltip from "@material-ui/core/Tooltip";
import ArrowUpwardIcon from "@material-ui/icons/ArrowUpward";
import { createBrowserHistory } from "history";
import React, { useState } from "react";
import { connect } from "react-redux";
import { Route, Router, Switch } from "react-router-dom";
import { animateScroll as scroll } from "react-scroll";
import IdleTimer from "react-idle-timer";
import ActionsViewPage from "../components/goalAction/ViewGoalAction";
import { userLogout } from "./../actions/login";
import NotFound from "./../components/error/NotFound";
import Footer from "./../components/Footer";
import GoalsViewPage from "./../components/goal/ViewGoal";
import ViewInternGoal from "./../components/goalIntern/ViewInternGoal";
import ViewInternPlan from "./../components/planIntern/ViewInternPlan";
import ViewInternGoalAction from "./../components/goalActionIntern/ViewInternGoalAction";
import ManageIntern from "./../components/manageIntern/ManageIntern";
import Header from "./../components/Header";
import Home from "./../components/Home";
import ErBndry from "./../components/error/ErrorBoundry";
import AdminUserPage from "./../components/user/AdminUserPage";
import AdminGapPage from "./../components/user/AdminGapPage";
import AlertDialogSlide from "./../components/login/IdleModal";
import ViewUser from "./../components/user/ViewUser";
import OnBoarding from "./../components/intern/OnBoarding";
import ViewRemainder from "./../components/remainder/ViewRemainder";
import Login from "./../components/login/Login";
import Mentor from "./../components/mentor-minutes/ViewMentor";
import Plan from "./../components/plan/ViewPlan";
import Tracking from "./../components/tracking/tracking";
import ReactQuiz from "./../components/punchbag/ReactQuiz";
import Certification from "./../components/punchbag/certification";
import Logout from "../components/login/Logout";
import "./../styles/Footer.css";

export const history = createBrowserHistory();

const scrollupHandler = (e) => {
  scroll.scrollToTop();
};

const AppRouters = (props) => {
  const { userIdleLogout, isLoggedIn, role } = props;

  const [timeOutDuration, setTimeOutDuration] = useState(180000);
  const [isVisible, setisVisible] = useState(false);
  const [isTimedOut, setIsTimeOut] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const checkScrollTop = () => {
    if (!isVisible && window.pageYOffset > 400) {
      setisVisible(true);
    } else if (isVisible && window.pageYOffset <= 400) {
      setisVisible(false);
    }
  };

  window.addEventListener("scroll", checkScrollTop);

  const onAction = (e) => {
    setIsTimeOut(false);
  };

  const onActive = (e) => {
    setIsTimeOut(false);
  };

  let idleTimer = null;

  //to validate the time if the user is idle...
  const onIdle = (e) => {
    // console.log("user is idle", e);
    if (isLoggedIn || isTimedOut) {
      userIdleLogout();
      history.push("/logout");
      setShowModal(false);
    } else if (isLoggedIn) {
      setShowModal(true);
      idleTimer.reset();
      setIsTimeOut(true);
    }
  };

  const handleClose = () => {
    setShowModal(false);
  };

  const handleLogout = () => {
    setShowModal(false);
    history.push("/logout");
    userIdleLogout();
  };

  return (
    <Router history={history}>
      <>
        <IdleTimer
          ref={(ref) => {
            idleTimer = ref;
          }}
          element={document}
          onIdle={onIdle}
          debounce={250}
          timeout={timeOutDuration}
          onActive={onActive}
          onAction={onAction}
        />
        {isLoggedIn && (
          <Header user={props.user} role={role} handleLogout={handleLogout} />
        )}
        <ErBndry>
          <Switch>
            <Route path="/" exact component={Login} />
            {isLoggedIn || <Route path="/home" component={Home} />}
            {isLoggedIn || <Route path="/userMgmt" component={AdminUserPage} />}
            {isLoggedIn || <Route path="/gap" component={AdminGapPage} />}
            {isLoggedIn || <Route path="/onboarding" component={OnBoarding} />}
            {isLoggedIn || <Route path="/goals" component={GoalsViewPage} />}
            {isLoggedIn || (
              <Route path="/internGoals" component={ViewInternGoal} />
            )}
            {isLoggedIn || (
              <Route path="/internPlans" component={ViewInternPlan} />
            )}
            {isLoggedIn || (
              <Route path="/internActions" component={ViewInternGoalAction} />
            )}
            {isLoggedIn || (
              <Route path="/actions" component={ActionsViewPage} />
            )}
            {isLoggedIn || <Route path="/plans" component={Plan} />}
            {isLoggedIn || <Route path="/mmins" component={Mentor} />}
            {isLoggedIn || <Route path="/mngIntern" component={ManageIntern} />}
            {isLoggedIn || <Route path="/mngIntern" component={ManageIntern} />}
            {isLoggedIn || <Route path="/punchbag" component={ReactQuiz} />}
            {isLoggedIn || <Route path="/cert" component={Certification} />}
            {isLoggedIn || <Route path="/rmdr" component={ViewRemainder} />}
            {isLoggedIn || <Route component={NotFound} />}
            {<Route component={Logout} />}
          </Switch>
        </ErBndry>

        {isLoggedIn || showModal && (
          <AlertDialogSlide
            showModal={showModal}
            handleClose={handleClose}
            handleLogout={handleLogout}
          />
        )}

        {isLoggedIn || isVisible === true && (
          <button className="scoller-footer-btn">
            {" "}
            <Tooltip title="Scroll up">
              <ArrowUpwardIcon onClick={scrollupHandler}></ArrowUpwardIcon>
            </Tooltip>
          </button>
        )}

        {isLoggedIn || (
          <footer>
            <Footer />
          </footer>
        )}
      </>
    </Router>
  );
};

const mapDispatchToProps = (dispatch) => {
  return {
    userIdleLogout: () => {
      dispatch(userLogout());
    },
  };
};

const mapStateToProps = (state) => {
  return {
    isLoggedIn: state.login.loginSuccess,
    user: state.login.firstName,
    role: state.login.role,
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(AppRouters);
