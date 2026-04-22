// import React from "react";
// import LoginForm from "./LoginForm";
// import { connect } from "react-redux";
// import { validLogin } from "./../../actions/login";
// import { history } from "./../../routers/AppRouters";

// class Login extends React.Component {
//   constructor(props) {
//     super(props);
//   }

//   render() {
//     return (
//       <div>
//         <LoginForm
//           OnSubmit={({ username, password } = {}) => {
//             // console.log(
//             //   "here is the submitted value :",
//             //   username,
//             //   "password",
//             //   password
//             // );
//             if (username) {
//               this.props.dispatch(
//                 validLogin({ username, password })
//               );
//             }
//           }}
//         />
//       </div>
//     );
//   }
// }

// export default connect()(Login);


import React from "react";
import LoginForm from "./LoginForm";
import { connect } from "react-redux";
import { validLogin } from "./../../actions/login";

class Login extends React.Component {
  render() {
    return (
      <div>
        <LoginForm
          OnSubmit={({ username, password } = {}) => {
            // If you type "bypass" in the username field, we trigger the fake flow
            if (username === "bypass") {
              this.props.dispatch(
                validLogin({
                  username: "bypass",
                  password: "nopassword",
                  isBypass: true // Custom flag for the Saga
                })
              );
            } else if (username) {
              // Normal login flow
              this.props.dispatch(
                validLogin({ username, password })
              );
            }
          }}
        />
      </div>
    );
  }
}

export default connect()(Login);