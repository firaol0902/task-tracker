import TaskItem from "./TaskItem";
import { useTasks } from "../store/taskContext";

const TaskList = () => {
  const { tasks } = useTasks();

  return (
    <ul className="border rounded overflow-hidden">
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}
      {tasks.length === 0 && <li className="p-2 text-center text-gray-500">No tasks yet</li>}
    </ul>
  );
};

export default TaskList;
