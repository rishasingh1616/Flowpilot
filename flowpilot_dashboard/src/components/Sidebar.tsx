import {
  LayoutDashboard,
  BarChart3,
  Users,
  Settings,
  Menu,
  X,
} from "lucide-react";

import { NavLink } from "react-router-dom";

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Sidebar = ({
  sidebarOpen,
  setSidebarOpen,
}: SidebarProps) => {
  return (
    <>
      {/* Mobile Menu Button */}

      <button
        className="fixed top-4 left-4 z-50 md:hidden bg-slate-900 p-2 rounded-lg"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? <X /> : <Menu />}
      </button>

      {/* Overlay */}

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}

      <div
        className={`
          fixed md:static
          top-0 left-0
          h-screen
          w-64
          bg-slate-900
          border-r border-slate-800
          p-5
          z-40
          transform
          transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >

        <h1 className="text-3xl font-bold mb-10">
          FlowPilot
        </h1>

        <nav className="space-y-3">

          <NavLink
            to="/"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-xl transition ${
                isActive
                  ? "bg-slate-800"
                  : "hover:bg-slate-800"
              }`
            }
          >
            <LayoutDashboard size={20} />
            Dashboard
          </NavLink>

          <NavLink
            to="/analytics"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-xl transition ${
                isActive
                  ? "bg-slate-800"
                  : "hover:bg-slate-800"
              }`
            }
          >
            <BarChart3 size={20} />
            Analytics
          </NavLink>

          <NavLink
            to="/users"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-xl transition ${
                isActive
                  ? "bg-slate-800"
                  : "hover:bg-slate-800"
              }`
            }
          >
            <Users size={20} />
            Users
          </NavLink>

          <NavLink
            to="/settings"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-xl transition ${
                isActive
                  ? "bg-slate-800"
                  : "hover:bg-slate-800"
              }`
            }
          >
            <Settings size={20} />
            Settings
          </NavLink>

        </nav>
      </div>
    </>
  );
};

export default Sidebar;