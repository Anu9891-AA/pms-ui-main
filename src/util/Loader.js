import React from "react";
import img from "./../images/loader.gif";
import "./../index.css";

function Loader() {
  return (
    <div className="loader center">
      <img className="loader__image" src={img} />
    </div>
  );
}

export default Loader;
