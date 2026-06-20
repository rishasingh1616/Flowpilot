const QuickStats = () => {
  return (
    <div className="bg-slate-900 p-6 rounded-2xl">

      <h2 className="text-xl font-semibold mb-6">
        Quick Stats
      </h2>

      <div className="space-y-5">

        <div>
          <div className="flex justify-between mb-2">
            <span className="text-slate-400">
              Server Storage
            </span>

            <span>70%</span>
          </div>

          <div className="w-full bg-slate-800 h-3 rounded-full">
            <div className="bg-blue-500 h-3 rounded-full w-[70%]"></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <span className="text-slate-400">
              Monthly Target
            </span>

            <span>85%</span>
          </div>

          <div className="w-full bg-slate-800 h-3 rounded-full">
            <div className="bg-green-500 h-3 rounded-full w-[85%]"></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <span className="text-slate-400">
              Active Users
            </span>

            <span>60%</span>
          </div>

          <div className="w-full bg-slate-800 h-3 rounded-full">
            <div className="bg-purple-500 h-3 rounded-full w-[60%]"></div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default QuickStats;