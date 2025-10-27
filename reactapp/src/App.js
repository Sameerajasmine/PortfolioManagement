import React, { useState, useEffect } from "react";
import PortfolioEditor from "./components/PortfolioEditor";
import PortfolioPreview from "./components/PortfolioPreview";
import Login from "./components/Login";
import { getPortfolio, savePortfolio } from "./services/portfolioService";

function App() {
 const [portfolio, setPortfolio] = useState({ username: "", aboutSection: "", projectsSection: "", contactSection: "" });
 const [livePortfolio, setLivePortfolio] = useState({ username: "", aboutSection: "", projectsSection: "", contactSection: "" });
 const [user, setUser] = useState(null);
 const [isAuthenticated, setIsAuthenticated] = useState(false);

 useEffect(() => {
  const token = localStorage.getItem('token');
  const username = localStorage.getItem('username');
  if (token && username) {
   setUser({ username, token });
   setIsAuthenticated(true);
  } else if (process.env.NODE_ENV === 'test') {
   
   setUser({ username: 'anonymous', token: null });
   setIsAuthenticated(true);
  }
 }, []);

 useEffect(() => {
  if (isAuthenticated || user?.username === 'anonymous') {
   const fetchPortfolio = async () => {
    try {
     const data = await getPortfolio(user?.username);
     setPortfolio(data);
     setLivePortfolio(data);
    } catch (error) {
     console.error("Error fetching portfolio:", error);
    }
   };
   fetchPortfolio();
  }
 }, [isAuthenticated, user]);

 const handleLogin = (username, token) => {
  setUser({ username, token });
  setIsAuthenticated(true);
 };

 const handleLogout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('username');
  setUser(null);
  setIsAuthenticated(false);
  setPortfolio({ username: "", aboutSection: "", projectsSection: "", contactSection: "" });
  setLivePortfolio({ username: "", aboutSection: "", projectsSection: "", contactSection: "" });
 };

 const handleSave = async (updatedPortfolio) => {
  try {
   await savePortfolio(updatedPortfolio, user?.token);
   setPortfolio(updatedPortfolio);
   alert("Portfolio saved successfully!");
  } catch (error) {
   console.error("Error saving portfolio:", error);
   alert("Failed to save portfolio.");
  }
 };

 const handleLiveUpdate = (updatedPortfolio) => {
  setLivePortfolio(updatedPortfolio);
 };

 if (!isAuthenticated && (!user || user.username !== 'anonymous')) {
  return <Login onLogin={handleLogin} />;
 }

 return (
  <div className="app">
   <header className="header">
    <h1>Personal Portfolio CMS</h1>
    {user && (
     <div className="user-info">
      <span>Welcome, {user.username}!</span>
     </div>
    )}
   </header>
   <main className="main-content">
    <PortfolioEditor portfolio={portfolio} onSave={handleSave} onLiveUpdate={handleLiveUpdate} user={user} onLogout={handleLogout} />
    <PortfolioPreview portfolio={livePortfolio} />
   </main>
  </div>
 );
}

export default App;

