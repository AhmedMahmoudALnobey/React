import React from "react";
import "./skills.css";
import Skilltab from "../SkillTabs/Skilltab.jsx";

function Skills() {
  return (
    <>
      <div className="skills-container">
        <h1>Skills</h1>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolor
          beatae, repudiandae consequuntur eaque dolorum unde cumque hic,
          mollitia dignissimos molestias omnis optio laudantium adipisci dolore
          rerum cupiditate, tenetur repellat fugiat? Qui natus repellendus
          veniam necessitatibus numquam voluptate suscipit minima amet cum
          vitae. Nam consequatur quia fugit libero quasi culpa exercitationem?
        </p>
        <div className="flex">
          <div className="skills-content">
            <div className="focus-head">
              <p>MY FOCUS</p>
            </div>
            <p>front end</p>
            <p>JavaScript</p>
            <p>system design</p>
          </div>
          <div className="skills-tabs">
            <Skilltab tabName={"HTML"} percent={90} />
            <Skilltab tabName={"css"} percent={90} />
            <Skilltab tabName={"javaScript"} percent={80} />
            <Skilltab tabName={"react"} percent={75} />
            <Skilltab tabName={"laravel"} percent={75} />
          </div>
        </div>
      </div>
    </>
  );
}

export default Skills;
