import { useState, useEffect } from "react";
import "./Homepage.css";

function Homepage({ tasks = [], setTasks }) {
  const [dark, setDark] = useState(false);

  // Apply dark/light theme to body
  useEffect(() => {
    document.body.classList.toggle("dark-mode", dark);
  }, [dark]);

  // Toggle task completed state
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Sort tasks by priority: High -> Medium -> Low, then by date
  const sortedTasks = [...tasks].sort((a, b) => {
    const order = { High: 1, Medium: 2, Low: 3 };
    const pa = a.priority || "Low";
    const pb = b.priority || "Low";

    if (order[pa] !== order[pb]) return order[pa] - order[pb];

    // fallback sort by startDate (older first)
    const da = a.startDate ? new Date(a.startDate) : new Date(0);
    const db = b.startDate ? new Date(b.startDate) : new Date(0);
    return da - db;
  });

  return (
    <div className="dashboard-page">
      {/* Theme Toggle */}
      <button className="theme-toggle" onClick={() => setDark(!dark)}>
        {dark ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <h2>Your Tasks</h2>

      <div className="card-grid">
        {sortedTasks.length === 0 ? (
          <p>No tasks yet.</p>
        ) : (
          sortedTasks.map((task) => (
            <div
              key={task.id}
              className={`task-card ${task.completed ? "done" : ""}`}
              onClick={() => toggleTask(task.id)}
            >
              <div className="task-card-top">
                <h3 className="task-title">{task.text}</h3>

                {/* Priority badge */}
                <div className="badges">
                  <span
                    className={`priority-badge ${(
                      task.priority || "Low"
                    ).toLowerCase()}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {task.priority || "Low"}
                  </span>

                  {/* Category badge */}
                  {task.category && (
                    <span
                      className="category-badge"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {task.category}
                    </span>
                  )}
                </div>
              </div>

              <p className="dates">
                Start: {task.startDate || "--"} <br />
                End: {task.endDate || "--"}
              </p>

              <span className="status">
                {task.completed ? "Completed" : "Pending"}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Homepage;
