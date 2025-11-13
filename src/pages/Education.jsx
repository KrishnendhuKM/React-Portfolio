import React from "react";
import "../Pages.css";

function Education() {
  return (
    <div className="page-container">
      <div className="page-content">
        <h1>Education</h1>
        
        <div className="education-item">
          <h3>MCA (Master of Computer Applications)</h3>
          <p className="institute">Mangalam College of Engineering<br></br>Ettumanoor,Kottayam</p>
          <p className="year">2023-2025</p>
        </div>

        <div className="education-item">
          <h3>Bachelor of Computer Applications</h3>
          <p className="institute">Fr.Porukkara CMI Colllege of Advanced Studies<br></br>Champakkulam,Alappuzha</p>
          <p className="year">2020-2023</p>
        </div>
      </div>
    </div>
  );
}

export default Education;