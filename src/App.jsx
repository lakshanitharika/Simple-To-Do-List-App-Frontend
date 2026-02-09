import React, { useState, useEffect } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  useEffect(function() {
    fetch('http://127.0.0.1:5000/tasks')
      .then(function(response) {
        return response.json();
      })
      .then(function(data) {
        setTasks(data);
      })
      .catch(function(err) {
        console.error("Error fetching tasks:", err);
      });
  }, []);

  function handleAddTask() {
    if (newTask.trim() === "") return;

    fetch('http://127.0.0.1:5000/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title: newTask }),
    })
      .then(function(response) {
        return response.json();
      })
      .then(function(data) {
        setTasks([...tasks, data]);
        setNewTask("");
      });
  }

  function handleDelete(id) {
    fetch(`http://127.0.0.1:5000/tasks/${id}`, {
      method: 'DELETE',
    }).then(function() {
      setTasks(tasks.filter(function(task) {
        return task.id !== id;
      }));
    });
  }

  return (
    <div style={{ padding: "50px", fontFamily: "Arial" }}>
      <h1>My To-Do List</h1>
      
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={newTask}
          onChange={function(e) { setNewTask(e.target.value) }}
          placeholder="Enter a task..."
          style={{ padding: "10px", width: "300px", marginRight: "10px" }}
        />
        <button onClick={handleAddTask} style={{ padding: "10px 20px" }}>
          Add
        </button>
      </div>

      <ul>
        {tasks.map(function(task) {
          return (
            <li key={task.id} style={{ marginBottom: "10px", listStyle: "none" }}>
              <span style={{ marginRight: "20px", fontSize: "18px" }}>
                {task.title}
              </span>
              <button 
                onClick={function() { handleDelete(task.id) }}
                style={{ color: "red", cursor: "pointer" }}
              >
                Delete (X)
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;