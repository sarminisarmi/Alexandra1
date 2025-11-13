// App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import LoginForm from "./Component/Login";
import Dashboard from "./Component/Dashboard";

// Wrapper component to handle logout logic
const DashboardWithLogout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return <Dashboard onLogout={handleLogout} />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/dashboard" element={<DashboardWithLogout />} />
      </Routes>
    </Router>
  );
}

export default App;
