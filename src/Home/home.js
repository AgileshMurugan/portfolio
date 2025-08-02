import { faGithub, faLinkedin, faTwitter } from "@fortawesome/free-brands-svg-icons";
import { faFingerprint } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
export function Home(){

    return(
        <>
        <div className="navbar">
          <div className="title ms-5">
       <nav class="navbar navbar-expand-lg ms-5">
  <a class="navbar-brand" href="#"><b>Agilesh</b></a><b id="sur">Murugan</b>
   <FontAwesomeIcon icon={faFingerprint} size="2xl" style={{color: "#ff5900",}} className="ms-3"/>
  </nav>
  </div>
  <div className="nav2 mt-2">
  <nav class="navbar navbar-expand-lg">
  <div class="collapse navbar-collapse" id="navbarNav">
    <ul class="navbar-nav">
      <li class="nav-item active">
        <a class="nav-link mt-4 " href="#" id="home">Home</a>
      </li>
      <li class="nav-item active">
        <a class="nav-link text-light mt-4" href="#">About</a>
      </li>
      <li class="nav-item active">
        <a class="nav-link text-light mt-4" href="#">Service</a>
      </li>
      <li class="nav-item active">
        <a class="nav-link text-light mt-4" href="#">Resume</a>
      </li>
      <li class="nav-item active">
        <a class="nav-link text-light mt-4" href="#">Portfolio</a>
      </li>
      <li class="nav-item active">
        <a class="nav-link text-light mt-4" href="#">Freelancer</a>
      </li>
      <li class="nav-item active">
        <a class="nav-link text-light mt-4" href="#">Blog</a>
      </li>
      <li class="nav-item active">
        <a class="nav-link text-light mt-4" href="#">Contact</a>
      </li>
    </ul>
    <FontAwesomeIcon icon={faGithub} className="ms-4 mt-4" id="github"/>  
    <FontAwesomeIcon icon={faLinkedin} className="ms-4 mt-4" id="linkedin"/>
    <FontAwesomeIcon icon={faTwitter} className="ms-4 mt-4" id="twitter"/>
  </div>
</nav><hr id="hr"/>
  </div>
</div>
        </>
    );
}     
