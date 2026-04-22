import { library } from "@fortawesome/fontawesome-svg-core";
import { fab } from "@fortawesome/free-brands-svg-icons";
import { createMuiTheme } from "@material-ui/core/styles";
import { ThemeProvider as MuiThemeProvider } from "@material-ui/core/styles";
import {
  faCaretDown,
  faCloudMoonRain,
  faCoffee,
  faUserPlus,
  faCouch,
  faHandsHelping,
  faHome,
  faInfo,
  faLightbulb,
  faLock,
  faSnowman,
  faUser,
  faEye,
  faSignOutAlt,
  faUserCog,
  faBullseye,
  faChalkboardTeacher,
  faRoad,
  faRocket,
  faSpaceShuttle,
  faUserClock,
  faPaperPlane,
  faTachometerAlt,
  faGraduationCap,
  faToggleOff,
  faToggleOn,
  faBell,
  faBomb,
  faBookReader,
  faFilm,
  faTablet,
  faLifeRing,
} from "@fortawesome/free-solid-svg-icons";
import React from "react";
import ReactDOM from "react-dom";
import { Provider } from "react-redux";
import "./index.css";
import AppRouters from "./routers/AppRouters";
import Loader from "./util/Loader";
import configureStore from "./store/configureStore";
import TableApp from "./../src/components/Table/index";
library.add(
  fab,
  faHandsHelping,
  faInfo,
  faUserPlus,
  faCoffee,
  faCouch,
  faUser,
  faSnowman,
  faLock,
  faCloudMoonRain,
  faHome,
  faLightbulb,
  faCaretDown,
  faEye,
  faSignOutAlt,
  faUserCog,
  faBullseye,
  faChalkboardTeacher,
  faRoad,
  faRocket,
  faSpaceShuttle,
  faUserClock,
  faPaperPlane,
  faTachometerAlt,
  faGraduationCap,
  faToggleOff,
  faToggleOn,
  faBell,
  faBomb,
  faBookReader,
  faFilm,
  faTablet,
  faLifeRing
);

const THEME = createMuiTheme({
  palette: {
    primary: {
      light: "#757ce8",
      main: "#3f50b5",
      dark: "#002884",
      contrastText: "#fff",
    },
    secondary: {
      // light: "rgba(225, 110, 28, 0.91)",
      main: "rgba(0, 38, 88, 0.91)",
      // dark: "rgba(225, 110, 28, 0.91)",
      contrastText: "#fff",
    },
  },
  // typography: {
  //   fontFamily: `"SF Pro Text", "Myriad Set Pro", "SF Pro Icons", "Helvetica Neue",
  //   "Helvetica", "Arial", "sans-serif"`,
  // },
});

export const store = configureStore();

ReactDOM.render(
  // <React.StrictMode>
  <Provider store={store}>
    <MuiThemeProvider theme={THEME}>
      <AppRouters />
    </MuiThemeProvider>
  </Provider>,
  // </React.StrictMode>,
  document.getElementById("root")
);
