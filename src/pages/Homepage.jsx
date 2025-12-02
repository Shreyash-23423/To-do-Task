import "./HomePage.css";

function HomePage({ tasks, setTasks }) {
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="home-container">
      <h1>Your Tasks</h1>

      <div className="card-grid">
        {tasks.length === 0 ? (
          <p>No tasks added yet.</p>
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

export default HomePage;
