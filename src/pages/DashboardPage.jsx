import React, { useState } from "react";
import jsPDF from "jspdf";
import "./DashboardPage.css";

function DashboardPage({ tasks, setTasks }) {
  const [newTask, setNewTask] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [priority, setPriority] = useState("Low");
  const [category, setCategory] = useState("Personal");

  const addTask = () => {
    if (!newTask.trim()) return;

    const newTaskObj = {
      id: Date.now(),
      text: newTask,
      completed: false,
      startDate,
      endDate,
      priority,
      category,
    };

    setTasks([...tasks, newTaskObj]);

    setNewTask("");
    setStartDate("");
    setEndDate("");
    setPriority("Low");
    setCategory("Personal");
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

  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(22);
    doc.setFont("helvetica", "bold");
    doc.text("Task Manager - Task Report", 105, 20, { align: "center" });

    const today = new Date().toLocaleDateString();
    doc.setFontSize(12);
    doc.text(`Generated on: ${today}`, 20, 30);

    doc.line(20, 35, 190, 35);

    let y = 50;
    doc.setFontSize(14);

    if (tasks.length === 0) {
      doc.text("No tasks available.", 20, y);
    } else {
      tasks.forEach((task, index) => {
        doc.setFont("helvetica", "bold");
        doc.text(`${index + 1}. ${task.text}`, 20, y);
        y += 10;

        doc.setFont("helvetica", "normal");
        doc.setFontSize(12);
        doc.text(`Priority: ${task.priority}`, 20, y);
        y += 7;

        doc.text(`Category: ${task.category}`, 20, y);
        y += 7;

        doc.text(
          `Start: ${task.startDate || "--"}   End: ${task.endDate || "--"}`,
          20,
          y
        );
        y += 12;

        if (y > 270) {
          doc.addPage();
          y = 20;
        }
      });
    }

    doc.save("My_Tasks_Report.pdf");
  };

  return (
    <div className="dashboard-container">
      <h1>My Tasks</h1>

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

        {/* Priority */}
        <label>
          Priority:
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </label>

        {/* Category */}
        <label>
          Category:
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option>Personal</option>
            <option>Work</option>
            <option>Study</option>
            <option>Shopping</option>
            <option>Fitness</option>
          </select>
        </label>

        {/* Floating Add Button */}
        <button className="fab" onClick={addTask}>+</button>
      </div>

      <button onClick={downloadPDF} className="download-btn">
        Download PDF
      </button>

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

              <div className="task-meta">
                <span className={`priority-badge ${task.priority.toLowerCase()}`}>
                  {task.priority}
                </span>

                <span className="category-badge">
                  {task.category}
                </span>
              </div>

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
