
import React from "react";

const TaskInput = ({ input, setInput, addTask }) => {
    const handlekeyPress = (e) => {
        if (e.key === "Enter") addTask();

    };

    return (
        <div className="flex-mb-6">
            <div className="flex gap-3 justify-center w-full">
            <input 
            type="text"
            value={input}
            placeholder="Enter task...."
            onChange={(e) => setInput(e.target.value)} 
            onKeyDown={handlekeyPress}
            className=" flex-1 p-2 border border-gray-300 rounded-1-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
            onClick={addTask}
            className="bg-blue-500 text-white px-4 py-2 rounded-1-md hover:bg-blue-600 transition-colors"
            >
                Add
            </button>
            </div>

        </div>
    );
};

export default TaskInput