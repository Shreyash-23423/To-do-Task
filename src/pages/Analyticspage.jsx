import React, { useMemo } from "react";
import { Bar, Line, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import "./AnalyticsPage.css";

ChartJS.register(
  BarElement,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
);

function AnalyticsPage({ tasks }) {
  // ----------- 1️⃣ Daily Completed Tasks (Bar Chart) ------------------
  const dailyData = useMemo(() => {
    const counts = {};

    tasks.forEach((task) => {
      if (task.completed && task.endDate) {
        counts[task.endDate] = (counts[task.endDate] || 0) + 1;
      }
    });

    const labels = Object.keys(counts);
    const values = Object.values(counts);

    return {
      labels,
      datasets: [
        {
          label: "Tasks Completed",
          data: values,
          backgroundColor: "rgba(54, 162, 235, 0.6)",
        },
      ],
    };
  }, [tasks]);

  // ----------- 2️⃣ Productivity Trend (Line Chart) ------------------
  const trendData = useMemo(() => {
    let days = {};
    tasks.forEach((task) => {
      if (task.endDate) {
        days[task.endDate] = days[task.endDate] || { total: 0, done: 0 };
        days[task.endDate].total += 1;
        if (task.completed) days[task.endDate].done += 1;
      }
    });

    const labels = Object.keys(days);
    const productivity = labels.map((d) =>
      ((days[d].done / days[d].total) * 100).toFixed(0)
    );

    return {
      labels,
      datasets: [
        {
          label: "Productivity (%)",
          data: productivity,
          borderColor: "rgba(255,99,132,1)",
          fill: true,
          tension: 0.4,
          backgroundColor: "rgba(255,99,132,0.2)",
        },
      ],
    };
  }, [tasks]);

  // ----------- 3️⃣ Category Distribution (Pie Chart) ------------------
  const categoryData = useMemo(() => {
    const categoryCounts = {};

    tasks.forEach((task) => {
      const cat = task.category || "Uncategorized";
      categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
    });

    return {
      labels: Object.keys(categoryCounts),
      datasets: [
        {
          label: "Categories",
          data: Object.values(categoryCounts),
          backgroundColor: [
            "rgba(255, 99, 132, 0.6)",
            "rgba(54, 162, 235, 0.6)",
            "rgba(255, 206, 86, 0.6)",
            "rgba(75, 192, 192, 0.6)",
            "rgba(153, 102, 255, 0.6)",
          ],
        },
      ],
    };
  }, [tasks]);

  return (
    <div className="analytics-container">
      <h1>📊 Productivity Analytics</h1>

      <div className="chart-card">
        <h2>Daily Completed Tasks</h2>
        <Bar data={dailyData} />
      </div>

      <div className="chart-card">
        <h2>Productivity Trend</h2>
        <Line data={trendData} />
      </div>

      <div className="chart-card">
        <h2>Category Distribution</h2>
        <Pie data={categoryData} />
      </div>
    </div>
  );
}

export default AnalyticsPage;
        