import React from "react";
import img1 from "../Body/my_img1.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faLocationDot, faPhoneVolume } from "@fortawesome/free-solid-svg-icons";
export function Body(){

    return(
        <>
        <div className="mainbody text-light d-flex">
            <div className="content-text p-5">
            <h6>Hi There! I'm Agilesh,</h6>
            <h1 className="mt-2" id="bodytitle">FULL STACK DEVELOPER |</h1>
            <p>As a dedicated Full Stack Developer specializing in front-end development, I excel in creating dynamic, responsive, and user-centric interfaces. Proficient in modern frameworks like React.js, Angular, and Vue.js, I deliver seamless designs that align with user needs. My expertise includes utilizing HTML5, CSS3, and JavaScript/TypeScript to develop maintainable, high-performance applications..</p>
            <FontAwesomeIcon icon={faLocationDot} size="lg" id="location"/> Coimbatore 
            <FontAwesomeIcon icon={faPhoneVolume} size="lg" id="contact"/> +91 xxxx xxxx
            <FontAwesomeIcon icon={faEnvelope} size="lg" id="mail"/> agixxxx@gmail.com
            <div className="button">
            <button type="button" id="btn1" class="btn mt-5">Download CV</button>
        </div>
        </div>
        <div className="image ms-5 mt-4">
            <img src={img1} height={450} width={390} className="ms-5"/>
        </div>
        </div>
        </>
    );
}