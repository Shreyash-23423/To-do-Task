import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/HomePage";
import DashboardPage from "./pages/DashboardPage";
import TaskForm from "./pages/TaskForm";

function App() {
  const [tasks, setTasks] = useState([]);

  return (
    <BrowserRouter>
      <nav>
        <h2 style={{ color: "white", margin: 0 }}>To-Do Manager</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/add-task">Add Task</Link>
        </div>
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
