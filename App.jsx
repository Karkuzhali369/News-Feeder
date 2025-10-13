// src/App.jsx
import React, { useState } from "react";
import LoginComponent from "./components/LoginComponent";
import NewsFeed from "./components/NewsFeed";
import "./index.css";

const App = () => {
  const [user, setUser] = useState(null);

  const handleLogout = () => setUser(null);

  return (
    <div className="min-h-screen bg-gray-100 font-['Inter']">
      {!user ? (
        <LoginComponent onLogin={setUser} />
      ) : (
        <NewsFeed user={user} onLogout={handleLogout} />
      )}
    </div>
  );
};

export default App;
