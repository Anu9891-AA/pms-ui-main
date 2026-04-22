import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Alert from "@material-ui/lab/Alert";
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { getAllIntern } from "../actions/intern";
import { getAllUser } from "../actions/user";
import { viewLov } from "../actions/util";
import { getInternPlan } from "./../actions/planIntern";
import { getAllInternAction } from "./../actions/goalActionIntern";
import { getAllInternGoal } from "./../actions/goalIntern";
import { getInternMentor } from "./../actions/mentor";
import { getAllGoal, selectedGoal } from "./../actions/goal";
import { getAllQuestion } from "./../actions/question";
import { selectedPlan } from "./../actions/plan";
import punchbag from "./../images/punchBags.svg";
import { history } from "./../routers/AppRouters";
import "./../styles/grid.css";

const Home = ({ role, sendMsg }) => {
  const [localMessage, setLocalMessage] = React.useState(false);

  const redirect = (input) => {
    console.log("Input:", input, "Current Role:", role);
    if (input === "Admin" || role === "Sadmin") {
      history.push("/userMgmt");
    } else {
      setLocalMessage(true);
    }

    if (
      input === "onboarding" ||
      (role === "Counselor" || role === "Mentor" || role === "Sadmin")
    ) {
      history.push("/onboarding");
    } else {
      setLocalMessage(true);
    }

    if (input === "punchbag") {
      history.push("/punchbag");
    }

    if (input === "dashboard") {
      //Since everyone have access removing the condition...
      // (role === "Counselor" ||
      //   role === "Tech-Supervisor" ||
      //   role === "Sadmin" ||
      //   role === "Mentor")
      // )
      history.push("/mngIntern");
    }

    if (input === "gap" || role === "Sadmin") {
      history.push("/gap");
    }

    if (input === "certification") {
      history.push("/cert");
    }

    // if (input === "plan") {
    //   history.push("/internPlans");
    // }

    if (input === "mmins") {
      //since everyone Have access to this one, so removing the condition...
      //   (role === "Counselor" ||
      //     role === "Tech-Supervisor" ||
      //     role === "Sadmin" ||
      //     role === "Mentor")
      // )
      history.push("/mmins");
    }
    // if (input === "tracking" && role === "Sadmin") {
    //   history.push("/tracking");
    // }
  };

  const closing = () => {
    setLocalMessage(false);
  };

  useEffect(() => {
    sendMsg();
  }, []);

  return (
    <div className="grid-align">
      <div className="grid-margin">
        {localMessage === true && (
          <Alert
            onClose={() => {
              closing();
            }}
            severity="info"
            varient="outlined"
          >
            Please check with your Supervisor to get access
          </Alert>
        )}

        <div className="grid-box">
          <a
            style={{ textDecoration: "none" }}
            onClick={() => {
              redirect("Admin");
            }}
          >
            <p className="grid-img-align">
              <FontAwesomeIcon icon="user-cog" color="chocolate" size="3x" />
            </p>
            <p></p>
            <label className="grid-label" style={{ paddingLeft: "10px" }}>
              User Management
            </label>
            <p></p>
            <label className="grid-label-g" style={{ paddingLeft: "47px" }}>
              Create Users
            </label>
            <p></p>
          </a>
        </div>

        <div className="grid-box">
          <a
            onClick={() => {
              console.log("I got clicked...");
              redirect("gap");
            }}
          >
            <p className="grid-img-align">
              <FontAwesomeIcon icon="bullseye" color="Red" size="3x" />
            </p>
            <p></p>
            <label className="grid-label" style={{ paddingLeft: "13px" }}>
              Goal-Action-Plan
            </label>
            <p></p>
            <label className="grid-label-g" style={{ paddingLeft: "28px" }}>
              Enterprise Application
            </label>
            <label className="grid-label-g" style={{ paddingLeft: "52px" }}>
              {" "}
              Integration
            </label>
          </a>
        </div>

        <div className="grid-box">
          <a
            onClick={() => {
              redirect("onboarding");
            }}
          >
            {/* <img alt="image1" className="grid-img-align" src={onBoarding} /> */}
            <p className="grid-img-align">
              <FontAwesomeIcon
                icon="space-shuttle"
                color="blue"
                size="3x"
                rotate="true"
              />
            </p>
            <p></p>
            <label className="grid-label" style={{ paddingLeft: "31px" }}>
              On-Boarding
            </label>
            <p></p>
            <label className="grid-label-g" style={{ paddingLeft: "28px" }}>
              About Technology
            </label>
            <label className="grid-label-g" style={{ paddingLeft: "48px" }}>
              {" "}
              Excellence
            </label>
            <p></p>
          </a>
        </div>

        <div className="grid-box">
          <a
            onClick={() => {
              redirect("punchbag");
            }}
          >
            <p className="grid-img-align">
              <img
                src={punchbag}
                alt="React Logo"
                style={{ height: "165%", width: "39%" }}
              />
            </p>
            <p></p>
            <label className="grid-label" style={{ paddingLeft: "42px" }}>
              Punch Bag
            </label>
            <p></p>
            <label className="grid-label-g" style={{ paddingLeft: "20px" }}>
              Our Areas of Expertise
            </label>
          </a>
        </div>

        <div className="grid-box">
          <a
            onClick={() => {
              redirect("mmins");
            }}
          >
            {/* <img
                alt="image1"
                className="grid-img-align"
                src={mmins}
              /> */}
            <p className="grid-img-align">
              <FontAwesomeIcon icon="user-clock" color="#15b5ea" size="3x" />
            </p>
            <p></p>
            <label className="grid-label" style={{ paddingLeft: "21px" }}>
              Mentor Minutes
            </label>
            <p></p>
            <label className="grid-label-g" style={{ paddingLeft: "13px" }}>
              Software Development
            </label>
            <label className="grid-label-g" style={{ paddingLeft: "26px" }}>
              {" "}
              Methology Services
            </label>
          </a>
        </div>

        <div className="grid-box">
          <a
            onClick={() => {
              redirect("dashboard");
            }}
          >
            {/* <img alt="image1" className="grid-img-align" src={plan} /> */}
            <p className="grid-img-align">
              <FontAwesomeIcon icon="graduation-cap" color="black" size="3x" />
            </p>
            <p></p>
            <label className="grid-label" style={{ paddingLeft: "30px" }}>
              Manage Intern
            </label>
            <p></p>
            <label className="grid-label-g" style={{ paddingLeft: "35px" }}>
              Systems Integration
            </label>
            <label className="grid-label-g" style={{ paddingLeft: "63px" }}>
              {" "}
              Services
            </label>
          </a>
        </div>

        <div className="grid-box">
          <a
            onClick={() => {
              // redirect("dashboard");
            }}
          >
            {/* <img alt="image1" className="grid-img-align" src={tracking} /> */}
            <p className="grid-img-align">
              <FontAwesomeIcon icon="life-ring" color="red" size="3x" />
            </p>
            <p></p>
            <label className="grid-label" style={{ paddingLeft: "50px" }}>
              Support
            </label>
            <p></p>
            <label className="grid-label-g" style={{ paddingLeft: "10px" }}>
              Application Development
            </label>
            <label className="grid-label-g" style={{ paddingLeft: "59px" }}>
              {" "}
              Services
            </label>
          </a>
        </div>
        <div className="grid-box">
          <a
            onClick={() => {
              redirect("certification");
            }}
          >
            {/* <img alt="image1" className="grid-img-align" src={action} /> */}
            <p className="grid-img-align">
              <FontAwesomeIcon icon="paper-plane" color="Green" size="3x" />
            </p>
            <p></p>
            <label className="grid-label" style={{ paddingLeft: "35px" }}>
              Certification
            </label>
            <p></p>
            <label className="grid-label-g" style={{ paddingLeft: "22px" }}>
              Architecture Advisory
            </label>
            <label className="grid-label-g" style={{ paddingLeft: "58px" }}>
              {" "}
              Services
            </label>
          </a>
        </div>
        <div className="grid-box">
          <a
            onClick={() => {
              // redirect("books");
            }}
          >
            {/* <img alt="image1" className="grid-img-align" src={action} /> */}
            <p className="grid-img-align">
              <FontAwesomeIcon icon="book-reader" color="brown" size="3x" />
            </p>
            <p></p>
            <label className="grid-label" style={{ paddingLeft: "59px" }}>
              Books
            </label>
            <p></p>
            <label className="grid-label-g" style={{ paddingLeft: "33px" }}>
              Learning By Books
            </label>
            {/* <label className="grid-label-g" style={{ paddingLeft: "58px" }}>
              {" "}
              Books
            </label> */}
          </a>
        </div>
        <div className="grid-box">
          <a
            onClick={() => {
              // redirect("vedio");
            }}
          >
            {/* <img alt="image1" className="grid-img-align" src={action} /> */}
            <p className="grid-img-align">
              <FontAwesomeIcon icon="film" color="#FE2712" size="3x" />
            </p>
            <p></p>
            <label className="grid-label" style={{ paddingLeft: "59px" }}>
              Video
            </label>
            <p></p>
            <label className="grid-label-g" style={{ paddingLeft: "33px" }}>
              Learning By Videos
            </label>
            {/* <label className="grid-label-g" style={{ paddingLeft: "58px" }}>
              {" "}
              
            </label> */}
          </a>
        </div>
        <div className="grid-box">
          <a
            onClick={() => {
              // redirect("kindle");
            }}
          >
            {/* <img alt="image1" className="grid-img-align" src={action} /> */}
            <p className="grid-img-align">
              <FontAwesomeIcon icon="tablet" color="silver" size="3x" />
            </p>
            <p></p>
            <label className="grid-label" style={{ paddingLeft: "59px" }}>
              Kindle
            </label>
            <p></p>
            <label className="grid-label-g" style={{ paddingLeft: "33px" }}>
              Push it to Kindle...
            </label>
            {/* <label className="grid-label-g" style={{ paddingLeft: "58px" }}>
              {" "}
              Kindle
            </label> */}
          </a>
        </div>

        <div className="grid-box">
          <a
            onClick={() => {
              // redirect("exp");
            }}
          >
            {/* <img alt="image1" className="grid-img-align" src={action} /> */}
            <p className="grid-img-align">
              <FontAwesomeIcon icon="bomb" color="black" size="3x" />
            </p>
            <p></p>
            <label className="grid-label" style={{ paddingLeft: "50px" }}>
              Remainder
            </label>
            <p></p>
            <label className="grid-label-g" style={{ paddingLeft: "33px" }}>
              Trigger Remainder...
            </label>
            {/* <label className="grid-label-g" style={{ paddingLeft: "58px" }}>
              {" "}
              Kindle
            </label> */}
          </a>
        </div>

        <p></p>
        <p></p>
        <p></p>
        <p></p>
      </div>
      <div>
        <p>...</p>
      </div>
    </div>
  );
};

const mapDispatchToProps = (dispatch) => {
  return {
    sendMsg: (x) => {
      dispatch(viewLov());
      dispatch(getAllUser());
      dispatch(getAllIntern());
      dispatch(getInternMentor());
      dispatch(getInternPlan());
      dispatch(getAllInternGoal());
      dispatch(getAllInternAction());
      dispatch(getAllGoal());
      dispatch(getAllQuestion());
      //we will only load the Goal. when the user select the filter button, we will load the below two calls.
      // dispatch(getAllInternGoal());
    },
  };
};

const mapStateToProps = (state) => {
  return { role: state.login.role, userId: state.login.dbId };
};

export default connect(mapStateToProps, mapDispatchToProps)(Home);
