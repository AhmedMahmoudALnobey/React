import React from "react";
import "./PortfolioCard.css";
function PortfolioCard({ cardName , color } ) {
  return (
    <div className="card" style={{backgroundColor: color}}>
      <h1>{cardName}</h1>
    </div>
  );
}

export default PortfolioCard;
