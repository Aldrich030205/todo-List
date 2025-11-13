import React, { useState } from 'react'
import Task from './Task';
import TaskInput from './TaskInput'


const ToDoList = () => {
    const [tasks, setTask] = useState([]);
    const [input, setInput] = useState("");

    const addTask = () => {
        if (input.trim() === "") return;
        setTask([...tasks, { text: input, completed: false}]);
        setInput("");
    };
    
    const toggleTask = (index) => {
        const newTasks = [...tasks];
        newTasks[index].completed = !newTasks[index].completed;
        setTask(newTasks);
    };

    const deleteTask = (index) => {
        const newTasks = tasks.filter((_, i) => i !== index);
        setTask(newTasks);
    };

    const editTask = (index, newText) => {
      const newTasks = [...tasks];
      newTasks[index].text = newText;
      setTask(newTasks);
    };

    return (
    <div className="w-full max-w-md bg-gray-50 p-6 rounded shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-center text-gray-700">Todo-List</h2>
      <TaskInput input={input} setInput={setInput} addTask={addTask} />
      <ul>
        {tasks.map((task, index) => (
          <Task
            key={index}
            task={task}
            index={index}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
            editTask={editTask}
          />
        ))}
      </ul>
    </div>
  );
  
};

export default ToDoList;