import React, { useState } from "react";
import ReactDOM from "react-dom/client";

import './App.css';

function App() {
  const [tasks, setTasks] = useState([]); // List of tasks
  const [newTask, setNewTask] = useState(''); // New task text input
  const [category, setCategory] = useState('Extremely Important'); // Selected category

  // Function to handle adding a new task
  const addTask = () => {
    if (newTask.trim()) { // Check if the task input is not empty
      setTasks([...tasks, { text: newTask, category }]);
      setNewTask(''); // Clear the input field after adding
    }
  };

  // Function to delete a specific task
  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  // Function to handle "Enter" key press for adding tasks
  const a = (b) => {
    if (b.key === 'Enter') {
      addTask();
    }
  };

  return (
    <div className="container">
      <h1>To-Do List</h1>

      <input
        type="text"
        placeholder="Do something!"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        onKeyPress={a} // Trigger addTask on Enter key
      />

      <button onClick={addTask}>Add Task</button>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="Extremely Important">Extremely Important</option>
        <option value="Important">Important</option>
        <option value="Not Important">Not Important</option>
        <option value="You are fine without it">You are fine without it</option>
      </select>
      <ul>
        {tasks.map((tasks, index) => (
          <li key={index}>
            {tasks.text} - {tasks.category}
            <button onClick={() => deleteTask(index)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
// Render the App component
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

