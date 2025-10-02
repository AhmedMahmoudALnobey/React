import React from "react";
import "./skilltab.css";
function Skilltab({ tabName, percent }) {
  return (
    <>
      <div className="skilltab">
        <div className="tabName">{tabName}</div>
        <div className="overlay">
            <div className="layer" style={{width : `${percent}%`}}></div>
        </div>
      </div>
    </>
  );
}

export default Skilltab;
