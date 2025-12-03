import React, { useState } from "react";
import jsPDF from "jspdf";
import"./DashboardPage.css";

function DashboardPage({ tasks, setTasks }) {
  const [newTask, setNewTask] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const addTask = () => {
    if (!newTask.trim()) return;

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
        doc.text(`Status: ${task.completed ? "Completed" : "Pending"}`, 20, y);
        y += 7;

        doc.text(
          `Start Date: ${task.startDate || "--"}     End Date: ${task.endDate || "--"}`,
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

        <button onClick={addTask}>Add Task</button>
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
