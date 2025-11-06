import React from 'react'

const Task = ({ task,  index, toggleTask, deleteTask }) => {
  return (
    <li className='flex justify-between items-center bg-white p-3 mb-2 rounded shadow'>
        <span
        onClick={() => toggleTask(index)}
        className= {`flex-1 cursor-pointer ${task.commpleted ? "line-through text-gray-400" : "text-gray-800"}`}
        >
        {task.text}
        </span>
        <button
        onClick={() => deleteTask(index)}
        className='text-red-500 hover:text-red-700 font-bold'
        >
            Delete
        </button>
    </li>
  );
};

export default Task