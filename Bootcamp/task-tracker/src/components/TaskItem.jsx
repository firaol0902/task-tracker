import { useTasks } from "../store/taskContext";

const TaskItem = ({ task }) => {
  const { toggleTask, deleteTask, darkMode } = useTasks();

  return (
    <li className={`flex justify-between items-center p-2 border-b ${darkMode ? 'border-gray-700' : 'border-gray-300'}`}>
      <div className="flex items-center gap-2">
        <input 
          type="checkbox" 
          checked={task.completed} 
          onChange={() => toggleTask(task.id)}
        />
        <span className={task.completed ? "line-through text-gray-500" : ""}>{task.text}</span>
      </div>
      <button 
        onClick={() => deleteTask(task.id)} 
        className="text-red-500 hover:text-red-700"
      >
        Delete
      </button>
    </li>
  );
};

export default TaskItem;
