import React, { useState } from "react";

function DashboardPage() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const addTask = () => {
    if (newTask.trim() === "") return;
    const newTaskObj = {
      id: Date.now(),
      text: newTask,
      completed: false,
      startDate,
      endDate,
    };
    setTasks([...tasks, newTaskObj]);
    setNewTask("");
    setStartDate("");
    setEndDate("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="dashboard-container">
      <h1>My Tasks</h1>

      {/* Add Task Section */}
      <div className="add-task">
        <input
          type="text"
          placeholder="Enter a task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />

        <div className="date-group">
          <label>
            Start:
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </label>
          <label>
            End:
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </label>
        </div>

        <button onClick={addTask}>Add Task</button>
      </div>

      {/* Task List */}
      {tasks.length === 0 ? (
        <p style={{ textAlign: "center" }}>No tasks yet. Add one above!</p>
      ) : (
        tasks.map((task) => (
          <div key={task.id} className="task-item">
            <div>
              <span
                className={`task-text ${task.completed ? "completed" : ""}`}
                onClick={() => toggleTask(task.id)}
              >
                {task.text}
              </span>
              <div className="task-dates">
                <small>Start: {task.startDate}</small>
                <br />
                <small>End: {task.endDate}</small>
              </div>
            </div>
            <button className="delete-btn" onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default DashboardPage;
