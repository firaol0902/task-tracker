import Header from "../components/Header";
import TaskInput from "../components/TaskInput";
import TaskList from "../components/TaskList";
import { useTasks } from "../store/taskContext";

const Home = () => {
  const { darkMode } = useTasks();

  return (
    <div className={darkMode ? "bg-gray-900 text-white min-h-screen" : "bg-white text-black min-h-screen"}>
      <Header />
      <main className="max-w-md mx-auto p-4">
        <TaskInput />
        <TaskList />
      </main>
    </div>
  );
};

export default Home;
