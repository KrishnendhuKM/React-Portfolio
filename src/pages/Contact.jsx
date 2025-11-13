import React from "react";
import "../Pages.css";

function Contact() {
  return (
    <div className="page-container">
      <div className="page-content">
      <h1>Contact Me</h1>
      <div className="contact-info">
        <p>Email: <strong>krishnendhu@example.com</strong></p>
        <p>Phone: <strong>+91 98765 43210</strong></p>
        <p>LinkedIn: <a href="#" target="_blank">linkedin.com/in/krishnendhu</a></p>
        <p>GitHub: <a href="#" target="_blank">github.com/krishnendhu</a></p>
      </div>
    </div>
    </div>
  );
}

export default Contact;
