import React from "react";
import "./Components.css";

const PortfolioPreview = ({ portfolio }) => {
 return (
  <div className="preview">
   <h2>Portfolio Preview</h2>
   
   <div className="preview-section">
    <h3>Username</h3>
    <p data-testid="username-preview">{portfolio.username || "Enter your username..."}</p>
   </div>

   <div className="preview-section">
    <h3>About Me</h3>
    <p data-testid="about-preview">{portfolio.aboutSection ? ' ' + portfolio.aboutSection : "Tell us about yourself..."}</p>
   </div>

   <div className="preview-section">
    <h3>Projects</h3>
    <p data-testid="projects-preview">{portfolio.projectsSection ? ' ' + portfolio.projectsSection : "Showcase your amazing projects..."}</p>
   </div>

   <div className="preview-section">
    <h3>Contact</h3>
    <p data-testid="contact-preview">{portfolio.contactSection ? ' ' + portfolio.contactSection : "How can people reach you?"}</p>
   </div>
  </div>
 );
};

export default PortfolioPreview;

