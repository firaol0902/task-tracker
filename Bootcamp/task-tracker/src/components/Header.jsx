import { useTasks } from "../store/taskContext";
import { Link } from "react-router-dom";

const Header = () => {
  const { darkMode, toggleDarkMode } = useTasks();

  return (
    <header className={`flex justify-between items-center p-4 ${darkMode ? 'bg-gray-800 text-white' : 'bg-gray-100 text-black'}`}>
      <h1 className="text-2xl font-bold">Task Tracker</h1>
      <div className="flex items-center gap-4">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/stats" className="hover:underline">Stats</Link>
        <button 
          onClick={toggleDarkMode} 
          className="px-2 py-1 border rounded"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </header>
  );
};

export default Header;
