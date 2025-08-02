import { faFacebook, faGithub, faLinkedin, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
export function Footer() {
    return(
        <>
        <div className="footer p-5">
        © 2025 Freshers Team. All rights reserved.<br/>
        Made with <FontAwesomeIcon icon={faHeart} /> @agilesh_official websites.<br/>
        Follow me on 
        <div className="web mt-3">
        <FontAwesomeIcon icon={faWhatsapp} size="lg" id="wa" />
        <FontAwesomeIcon icon={faFacebook} size="lg" id="fb"/>
        <FontAwesomeIcon icon={faGithub} size="lg" id="gh"/>
         <FontAwesomeIcon icon={faLinkedin} size="lg" id="ln"/>
        </div>
        </div>
        </>
    );
    
}