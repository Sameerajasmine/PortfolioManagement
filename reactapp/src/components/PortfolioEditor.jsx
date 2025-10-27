import React, { useState, useEffect } from "react";
import "./Components.css";

const PortfolioEditor = ({ portfolio, onSave, onLiveUpdate, user, onLogout }) => {
 const [localPortfolio, setLocalPortfolio] = useState(portfolio);
 const [isLoading, setIsLoading] = useState(false);

 useEffect(() => {
  setLocalPortfolio(portfolio);
 }, [portfolio]);

 const handleChange = (e) => {
  const { name, value } = e.target;
  const updatedPortfolio = {
   ...localPortfolio,
   [name]: value,
  };
  setLocalPortfolio(updatedPortfolio);
  if (onLiveUpdate) {
   onLiveUpdate(updatedPortfolio);
  }
 };

 const handleSave = async () => {
  setIsLoading(true);
  try {
   await onSave(localPortfolio);
  } finally {
   setTimeout(() => setIsLoading(false), 1000);
  }
 };

 return (
  <div className="editor">
   <h2>Edit Portfolio</h2>

   <div className="form-group">
    <label htmlFor="username">Username</label>
    <input
     id="username"
     name="username"
     placeholder="Enter username"
     value={localPortfolio.username || ""}
     onChange={handleChange}
    />
   </div>

   <div className="form-group">
    <label htmlFor="aboutSection">About Me</label>
    <input
     id="aboutSection"
     name="aboutSection"
     placeholder="About Me"
     value={localPortfolio.aboutSection || ""}
     onChange={handleChange}
    />
   </div>

   <div className="form-group">
    <label htmlFor="projectsSection">Projects</label>
    <input
     id="projectsSection"
     name="projectsSection"
     placeholder="Projects"
     value={localPortfolio.projectsSection || ""}
     onChange={handleChange}
    />
   </div>

   <div className="form-group">
    <label htmlFor="contactSection">Contact</label>
    <input
     id="contactSection"
     name="contactSection"
     placeholder="Contact"
     value={localPortfolio.contactSection || ""}
     onChange={handleChange}
    />
   </div>

   <button 
    className="save-btn"
    onClick={handleSave}
    disabled={isLoading}
   >
    {isLoading ? 'Saving...' : 'Save'}
   </button>
   
   {user && user.username !== 'anonymous' && (
    <button 
     onClick={onLogout}
     className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 mt-4 w-full"
    >
     Logout
    </button>
   )}
  </div>
 );
};

export default PortfolioEditor;

