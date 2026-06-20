import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";

const revenueData = [
  { month: "Jan", revenue: 4000 },
  { month: "Feb", revenue: 3200 },
  { month: "Mar", revenue: 5000 },
  { month: "Apr", revenue: 4500 },
  { month: "May", revenue: 6200 },
  { month: "Jun", revenue: 7000 },
];

const trafficData = [
  { name: "Desktop", value: 55 },
  { name: "Mobile", value: 35 },
  { name: "Tablet", value: 10 },
];

const growthData = [
  { week: "W1", users: 120 },
  { week: "W2", users: 180 },
  { week: "W3", users: 250 },
  { week: "W4", users: 320 },
];

const COLORS = ["#3b82f6", "#22c55e", "#f59e0b"];

const Analytics = () => {
  return (
    <div>

      <h1 className="text-4xl font-bold mb-8">
        Analytics Dashboard
      </h1>

      {/* KPI CARDS */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

        <div className="bg-slate-900 p-6 rounded-2xl">
          <p className="text-slate-400">Total Revenue</p>
          <h2 className="text-3xl font-bold mt-2">$82,450</h2>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">
          <p className="text-slate-400">Active Users</p>
          <h2 className="text-3xl font-bold mt-2">4,820</h2>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">
          <p className="text-slate-400">Conversion Rate</p>
          <h2 className="text-3xl font-bold mt-2">12.5%</h2>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">
          <p className="text-slate-400">Bounce Rate</p>
          <h2 className="text-3xl font-bold mt-2">18%</h2>
        </div>

      </div>

      {/* CHARTS */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* BAR CHART */}

        <div className="bg-slate-900 p-6 rounded-2xl">

          <h2 className="text-xl font-semibold mb-4">
            Monthly Revenue
          </h2>

          <div className="h-80">

            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar
                  dataKey="revenue"
                  fill="#3b82f6"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>

          </div>

        </div>

        {/* PIE CHART */}

        <div className="bg-slate-900 p-6 rounded-2xl">

          <h2 className="text-xl font-semibold mb-4">
            Traffic Sources
          </h2>

          <div className="h-80">

            <ResponsiveContainer width="100%" height="100%">
              <PieChart>

                <Pie
                  data={trafficData}
                  dataKey="value"
                  outerRadius={120}
                  label
                >
                  {trafficData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>

                <Tooltip />

              </PieChart>
            </ResponsiveContainer>

          </div>

        </div>

      </div>

      {/* LINE CHART */}

      <div className="bg-slate-900 p-6 rounded-2xl mt-6">

        <h2 className="text-xl font-semibold mb-4">
          User Growth Trend
        </h2>

        <div className="h-96">

          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={growthData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="week" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="users"
                stroke="#22c55e"
                strokeWidth={3}
              />

            </LineChart>
          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
};

export default Analytics;