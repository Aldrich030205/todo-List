import React, { useState } from 'react'

const Task = ({ task,  index, toggleTask, deleteTask, editTask }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);

  const handleEdit = () => {
    if (isEditing && newText.trim() !== "") {
      editTask(index, newText);
    }
    setIsEditing(!isEditing);
  };


  return (
  
    <li className='flex justify-between items-center mb-2 bg-white p-2 rounded shadow-sm'>
      {isEditing ? (
        <input
          type='text'
          value={newText}
          onChange={(e) => setNewText(e.target.value)} 
          className="border px-2 py-1 rounded w-full mr-2"
        />
      ) : (
        <span className={`flex-1 cursor-pointer ${
          task.commpleted ? "line-through text-gray-400" : ""
        }`}
        onClick={() => toggleTask(index)}
        >
          {task.text}
        </span>
      )}
        <div className='flex gap-2'>
          <button 
            onClick={handleEdit}
            className='bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600'
          >
            {isEditing ? "Save" : "Edit"}
          </button>

          <button
        onClick={() => deleteTask(index)}
        className="bg-red-500 text-white px-2 py-1 rounded-1-md hover:bg-red-600 transition-colors w-15"
        >
            Delete
        </button>
        
        </div>
        {/* <span
        onClick={() => toggleTask(index)}
        className= {`flex-1 cursor-pointer ${task.commpleted ? "line-through text-gray-400" : "text-gray-800"}`}
        >
        {task.text}
        </span> */}
        
    </li>
  );
};

export default Task