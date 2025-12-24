import Header from "../components/Header";
import { useTasks } from "../store/taskContext";

const Stats = () => {
  const { tasks, darkMode } = useTasks();
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const remaining = total - completed;

  return (
    <div className={darkMode ? "bg-gray-900 text-white min-h-screen" : "bg-white text-black min-h-screen"}>
      <Header />
      <main className="max-w-md mx-auto p-4">
        <h2 className="text-xl font-bold mb-4">Task Stats</h2>
        <p>Total Tasks: {total}</p>
        <p>Completed Tasks: {completed}</p>
        <p>Remaining Tasks: {remaining}</p>
      </main>
    </div>
  );
};

export default Stats;
