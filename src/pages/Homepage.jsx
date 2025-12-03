import { useState, useEffect } from "react";
import "./Homepage.css";

function Homepage({ tasks, setTasks }) {
  const [dark, setDark] = useState(false);

  // Apply dark/light theme to body
  useEffect(() => {
    document.body.classList.toggle("dark-mode", dark);
  }, [dark]);

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="dashboard-page">

      {/* 🌙☀️ Theme Toggle */}
      <button className="theme-toggle" onClick={() => setDark(!dark)}>
        {dark ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <h2>Your Tasks</h2>

      <div className="card-grid">
        {tasks.length === 0 ? (
          <p>No tasks yet.</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className={`task-card ${task.completed ? "done" : ""}`}
              onClick={() => toggleTask(task.id)}
            >
              <h3>{task.text}</h3>
              <p className="dates">
                Start: {task.startDate || "--"} <br />
                End: {task.endDate || "--"}
              </p>
              <span className="status">
                {task.completed ? "✔ Done" : "⏳ Pending"}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Homepage;
