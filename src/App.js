// src/App.js
import React from "react";

const projects = [
  { name: "Expense Tracker", link: "https://github.com/zareen1805/expense-tracker.git" },
  { name: "Task Manager", link: "https://github.com/zareen1805/task-manager.git" },
  { name: "Event Planner", link: "https://github.com/zareen1805/Event-planner.git" },
  { name: "Notes App", link: "https://github.com/zareen1805/Notes-app.git" },
  { name: "Weather App", link: "https://github.com/zareen1805/Weather-App.git" },
  { name: "Movie App", link: "https://github.com/zareen1805/Movie-app.git" },
  { name: "Recipe App", link: "https://github.com/zareen1805/Recipe-app.git" },
  { name: "Shopping Store", link: "https://github.com/zareen1805/Shopping-store.git" },
  { name: "Islamic App", link: "https://github.com/zareen1805/Islamic-App.git" },
  { name: "Habit Tracker", link: "https://github.com/zareen1805/Habit-tracker.git" },
  { name: "Quotes App", link: "https://github.com/zareen1805/Qoutes-App.git" }
];

function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "30px", backgroundColor: "#f9f9f9" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>📂 My Portfolio Projects</h1>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px"
      }}>
        {projects.map((project, index) => (
          <div key={index} style={{
            padding: "20px",
            background: "white",
            borderRadius: "12px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            textAlign: "center",
            transition: "0.3s"
          }}>
            <h2 style={{ fontSize: "20px", marginBottom: "10px" }}>{project.name}</h2>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                padding: "10px 15px",
                backgroundColor: "#007bff",
                color: "white",
                borderRadius: "8px",
                textDecoration: "none"
              }}
            >
              🔗 View on GitHub
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
