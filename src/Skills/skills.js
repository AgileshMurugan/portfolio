import { faBootstrap, faCss3Alt, faGithub, faHtml5, faNode, faNpm, faReact, faSquareJs } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
export function Skills(){
    return(
        <>
        <div className="skills p-5">
         <h2> My Skills</h2>
        <h5 id="skill">Professional Profile - There is all about me!</h5>
         <hr/>
         <div className="icons d-flex mt-5">
        <div className="icon1 ms-5">
        <FontAwesomeIcon icon={faHtml5} size="2xl" /><br/><div id="i1">HTML5</div>
        </div>
        <div className="icon2 ms-5">
        <FontAwesomeIcon icon={faCss3Alt} size="2xl" /><br/><div id="i1">CSS3</div>
        </div>
        <div className="icon3 ms-5">
        <FontAwesomeIcon icon={faSquareJs} size="2xl" /><br/><div id="i1">JavaScript</div>
        </div>
        <div className="icon4 ms-5">
        <FontAwesomeIcon icon={faBootstrap} size="2xl" /><br/><div id="i1">Bootstrap</div>
        </div>
        <div className="icon5 ms-5">
        <FontAwesomeIcon icon={faReact} size="2xl" /><br/><div id="i1">React</div>
        </div>
        <div className="icon6 ms-5">
        <FontAwesomeIcon icon={faNpm} size="2xl" /><br/><div id="i1">Npm</div>
        </div>
        <div className="icon7 ms-5">
        <FontAwesomeIcon icon={faGithub} size="2xl" /><br/><div id="i1">Github</div>
        </div>
        <div className="icon8 ms-5">
        <FontAwesomeIcon icon={faNode} size="2xl" /><br/><div id="i1">Node.js</div>
        </div>
        </div>
        </div>
        </>
    );
}

