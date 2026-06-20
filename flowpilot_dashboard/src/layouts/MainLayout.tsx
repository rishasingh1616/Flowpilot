import { useState } from "react";
import Sidebar from "../components/Sidebar";

const MainLayout = ({ children }: any) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">

      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <main className="flex-1 p-4 md:p-8 overflow-x-hidden">
        {children}
      </main>

    </div>
  );
};

export default MainLayout;