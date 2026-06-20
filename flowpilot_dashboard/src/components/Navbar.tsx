import { Bell, Search, Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";
const Navbar = () => {
  const { darkMode, setDarkMode } = useTheme();
  const navigate = useNavigate();

const handleLogout = () => {
  localStorage.removeItem("token");
  navigate("/login");
};

  return (
    <div className="flex items-center justify-between mb-8">

      <div>
        <h1 className="text-4xl font-bold">
          Dashboard
        </h1>

        <p className="text-slate-400 mt-1">
          Welcome back, Risha 👋
        </p>
      </div>

      <div className="hidden md:flex items-center gap-4">

        <div className="flex items-center gap-2 bg-slate-900 px-4 py-3 rounded-xl">
          <Search size={18} className="text-slate-400" />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-sm"
          />
        </div>

        {/* Theme Toggle */}

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="bg-slate-900 p-3 rounded-xl hover:bg-slate-800 transition"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Notifications */}

        <button className="bg-slate-900 p-3 rounded-xl hover:bg-slate-800 transition">
          <Bell size={20} />
        </button>

        {/* Profile */}

        <div className="flex items-center gap-3 bg-slate-900 px-4 py-2 rounded-xl">

          <img
            src="https://i.pravatar.cc/40"
            alt="profile"
            className="w-10 h-10 rounded-full"
          />

          <div>
            <p className="font-semibold text-sm">
              Risha
            </p>

            <p className="text-slate-400 text-xs">
              Admin
            </p>
          </div>
          <button
  onClick={handleLogout}
  className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition"
>
  Logout
</button>

        </div>

      </div>

    </div>
  );
};

export default Navbar;