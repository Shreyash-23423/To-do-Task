import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/Homepage";
import DashboardPage from "./pages/DashboardPage";
import "./theme.css";
import AnalyticsPage from "./pages/Analyticspage";

function App() {
  const [tasks, setTasks] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.className = darkMode ? "dark-theme" : "light-theme";
  }, [darkMode]);

  return (
    <BrowserRouter>
      <nav className="glass-nav">
        <h2 className="app-title">To-Do Manager</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          {/* Removed Add Task */}
          <Link to="/analytics" className="nav-btn">Analytics</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage tasks={tasks} setTasks={setTasks} />} />
        <Route path="/dashboard" element={<DashboardPage tasks={tasks} setTasks={setTasks} />} />
        {/* Removed TaskForm route */}
        <Route path="/analytics" element={<AnalyticsPage tasks={tasks} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
