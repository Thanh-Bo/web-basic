import React , {useState} from "react";
import ReactDOM from 'react-dom/client';
import './App.css';

function App(){
    // List of tasks
    const [tasks , setTasks] = useState([]);// 
    // New tasks text input
    const [newTask , setNewTask] = useState();
    // Select category
    const [category, setCategory] = useState('Extremely Important');
    // Function handle adding new task
    const addTask = () => {
        if (newTask.trim()){/// Make sure new task isn't empty
            setTasks([... tasks, {text : newTask, category}]);
            setNewTask('');/// Clear input empty after adding into array
        }
    };
    //Function to delete specific task
    const deleteTask = (index) => {
        const updatedTasks = tasks.filter((_, i) => i !== index);
        setTasks(updatedTasks);
    };
    const keyFunction = (e) => {
        if (e.key === 'Enter'){
            addTask();
        }
    };

return (
    <div className="container">
        <h1>To-Do List</h1>
        <input type = 'text' id = 'text' className="text"
                placeholder = 'We all start somewhere!'
                value = {newTask}
                onChange ={(e) => setNewTask(e.target.value)}
                onKeyPress= {keyFunction} >

        </input>
        <button onClick = {addTask}>Add Task</button>
        <select 
            value = {category}
            onChange={(e) => setCategory(e.target.value)}
        >
            <option value="Extremely Important">Extremely Important</option>
            <option value="Important">Important</option>
            <option value="Not Important">Not Important</option>
            <option value="You are fine without it">You are fine without it</option>
        </select>
        <ul>
            {tasks.map((task, index) => (
                <li key = {index}>
                    {task.text} - {task.category}
                    <button onClick= {(e) => deleteTask(index)}>Get out</button>   
                </li>
            ))}
        </ul>
    </div>
);
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);