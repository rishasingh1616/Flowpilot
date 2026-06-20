import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", revenue: 4000 },
  { month: "Feb", revenue: 3000 },
  { month: "Mar", revenue: 5000 },
  { month: "Apr", revenue: 4780 },
  { month: "May", revenue: 5890 },
  { month: "Jun", revenue: 6390 },
];

const RevenueChart = () => {
  return (
    <div className="bg-slate-900 p-6 rounded-2xl mt-8">

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">
          Revenue Overview
        </h2>

        <button className="bg-slate-800 px-4 py-2 rounded-lg text-sm">
          Monthly
        </button>
      </div>

      <div className="h-80">

        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>

            <XAxis
              dataKey="month"
              stroke="#94a3b8"
            />

            <YAxis stroke="#94a3b8" />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#3b82f6"
              strokeWidth={3}
            />

          </LineChart>
        </ResponsiveContainer>

      </div>

    </div>
  );
};

export default RevenueChart;