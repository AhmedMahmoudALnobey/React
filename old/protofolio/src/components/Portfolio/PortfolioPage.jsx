import React from "react";
import "./Portfolio.css";
import PortfolioCard from "../PortfolioCard/PortfolioCard.jsx";
function PortfolioPage() {
  return (
    <>
      <div className="PortfolioPage">
        <h1>portfolio</h1>
        <div className=" portfolio-card-container">
          <PortfolioCard cardName={"web design"}  color={"white"} />
          <PortfolioCard cardName={"MOBILE DESIGN"}  color={"black"} />
          <PortfolioCard cardName={"UI/UX DESIGN"} color={"black"}/>
        </div>
      </div>
    </>
  );
}

export default PortfolioPage;
