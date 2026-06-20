import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import RevenueChart from "../components/RevenueChart";
import AIInsights from "../components/AIInsights";
import RecentActivity from "../components/RecentActivity";
import QuickStats from "../components/QuickStats";

import { getDashboardData } from "../api/dashboardApi";

const Dashboard = () => {
  const [data, setData] = useState({
    revenue: 0,
    users: 0,
    sales: 0,
    growth: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getDashboardData();
        setData(result);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <Navbar />

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <div className="bg-slate-900 p-6 rounded-2xl">
          <p className="text-slate-400">Revenue</p>
          <h2 className="text-3xl font-bold mt-2">
            ${data.revenue}
          </h2>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">
          <p className="text-slate-400">Users</p>
          <h2 className="text-3xl font-bold mt-2">
            {data.users}
          </h2>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">
          <p className="text-slate-400">Sales</p>
          <h2 className="text-3xl font-bold mt-2">
            {data.sales}
          </h2>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">
          <p className="text-slate-400">Growth</p>
          <h2 className="text-3xl font-bold mt-2">
            {data.growth}%
          </h2>
        </div>
      </div>

      {/* CHART */}
      <RevenueChart />

      {/* AI INSIGHTS */}
      <AIInsights />

      {/* LOWER SECTION */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">
        <div className="xl:col-span-2">
          <RecentActivity />
        </div>

        <QuickStats />
      </div>
    </div>
  );
};

export default Dashboard;