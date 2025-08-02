import { faFacebook, faGithub, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
export function Form(){

    return(
     <>
     <div className="form d-flex" id="form">
        <div className="contact p-5 mt-3">
            <h2>Get in Touch With Me On</h2>
         <FontAwesomeIcon icon={faWhatsapp} size="lg" id="wa1"/> Whatsapp<br/><br/>
         <FontAwesomeIcon icon={faFacebook} size="lg" id="fb1"/> Facebook<br/><br/>
         <FontAwesomeIcon icon={faGithub} size="lg" id="gh1"/> Github
        </div>
        <div className="form mt-3">
            <h5>Send a Message</h5>
        <form>
            <input type="text" placeholder="Your Name" id="form-name"/><br/><br/>
            <input type="text" placeholder="Your Email" id="form-email"/><br/><br/>      
         <textarea name="address" id="address" cols="23" placeholder="Send a message"></textarea><br/>
         <button type="button" id="btn2" class="btn mt-2">Send a message</button>
        </form>
        </div>
     </div>
     </>  
    );
}