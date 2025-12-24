import { useState } from "react";
import { useTasks } from "../store/taskContext";

const TaskInput = () => {
  const [text, setText] = useState("");
  const { addTask, darkMode } = useTasks();

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 my-4">
      <input 
        type="text" 
        value={text} 
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter a task"
        className={`flex-1 px-2 py-1 border rounded 
          ${darkMode ? 'bg-gray-800 text-white border-gray-700 placeholder-gray-400' 
                     : 'bg-white text-black border-gray-300 placeholder-gray-500'}`}
      />
      <button type="submit" className="px-4 py-1 bg-blue-500 text-white rounded hover:bg-blue-600">
        Add Task
      </button>
    </form>
  );
};

export default TaskInput;
