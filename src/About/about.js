import { faUserGraduate } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
export function About(){
    return(
        <>
        <div className="about p-5">
        <h2 id="me">About Me</h2>
        I’m <span id="name">Agilesh M</span>, a passionate MERN stack developer. As a Begginer, I’ve successfully learned frontend development, I’ve built a community of<br/><span id="name">25k+</span> followers on social media. Currently, I’m a  I-year <span id="name">MCA</span> student in Computer Science <br/>Engineering at <span id="me">Bharathiar University</span>, Coimbatore.<hr id="hr"/>
        <h2 id="me"><FontAwesomeIcon icon={faUserGraduate} id="ed1"/> Educational Qualification</h2><br/>
        <div className="cards">
        <div class="card-deck">
  <div class="card">
    
    <div class="card-body" id="card1">
      <h5 class="card-title" id="me">Higher Secondary Education<hr/></h5>
      <p class="card-text" id="text">
      <li>Completed schooling at <span id="me">Kendriya Vidyalaya, Dharmapuri</span>, fostering academic excellence and holistic development.</li>
      <li>Proud alumnus of Kendriya Vidyalaya, Dharmapuri, known for its national <span id="me">curriculum</span> and <span id="me">nurturing</span> environment.</li>
      <li>Foundation of education built at Kendriya Vidyalaya, Dharmapuri, emphasizing <span id="me">discipline</span> and <span id="me">all-round</span> growth.</li></p>
    </div>
    <div class="card-footer">
      <small class="text-muted">Completed on 2021</small>
    </div>
  </div>
  <div class="card mt-3">

    <div class="card-body" id="card1">
      <h5 class="card-title" id="me">Under-Graduation<hr/></h5>
      <p class="card-text" id="text"><li> Earned a Bachelor of Science degree in Physics from <span id="me">Government College of Arts & Science Namakkal</span>, laying the groundwork for analytical and scientific expertise.</li>
      <li>Graduated in <span id="me">Physics (B.Sc.)</span> from Government College of Arts & Science Namakkal, cultivating a <span id="me">strong foundation</span> in problem-solving and research</li>
      </p>
    </div>
    <div class="card-footer">
      <small class="text-muted">Completed on 2024d</small>
    </div>
  </div>
  <div class="card mt-3">

    <div class="card-body" id="card1">
      <h5 class="card-title" id="me">Post-Graduation<hr/></h5>
      <p class="card-text" id="text"><li>Pursuing Master of Computer Applications (MCA) in Computer Science Engineering at<span id="me"> Bharathiar University, Coimbatore</span>, focusing on advanced computing and software development.</li>
      <li>Currently enrolled in <span id="me">(MCA)</span> Computer Science Engineering at Bharathiar University, honing <span id="me">skills</span> in programming, data analytics, and system design.</li>
      </p>
    </div>
    <div class="card-footer">
      <small class="text-muted">Currently...</small>
    </div>
  </div>
</div>
        </div>
        </div>
        </>
    );
}