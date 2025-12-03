import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/Homepage";
import DashboardPage from "./pages/DashboardPage";
import TaskForm from "./pages/TaskForm";
import "./theme.css"; // NEW: global themes

function App() {
  const [tasks, setTasks] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  // Toggle theme class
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
          <Link to="/add-task">Add Task</Link>
        </div>

        {/* THEME SWITCH */}
        <label className="theme-switch">
          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
          />
          <span className="slider"></span>
        </label>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage tasks={tasks} setTasks={setTasks} />} />
        <Route
          path="/dashboard"
          element={<DashboardPage tasks={tasks} setTasks={setTasks} />}
        />
        <Route path="/add-task" element={<TaskForm tasks={tasks} setTasks={setTasks} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
