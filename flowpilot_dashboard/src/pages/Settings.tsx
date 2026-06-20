const Settings = () => {
  return (
    <div>

      <h1 className="text-4xl font-bold mb-8">
        Settings
      </h1>

      <div className="grid gap-6">

        {/* Profile Settings */}

        <div className="bg-slate-900 p-6 rounded-2xl">

          <h2 className="text-xl font-semibold mb-4">
            Profile Settings
          </h2>

          <div className="grid md:grid-cols-2 gap-4">

            <input
              type="text"
              placeholder="Full Name"
              className="bg-slate-800 p-3 rounded-xl outline-none"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="bg-slate-800 p-3 rounded-xl outline-none"
            />

          </div>

          <button className="mt-4 bg-blue-500 px-5 py-2 rounded-xl hover:bg-blue-600 transition">
            Save Changes
          </button>

        </div>

        {/* Notifications */}

        <div className="bg-slate-900 p-6 rounded-2xl">

          <h2 className="text-xl font-semibold mb-4">
            Notifications
          </h2>

          <div className="space-y-4">

            <label className="flex items-center justify-between">
              <span>Email Notifications</span>
              <input type="checkbox" defaultChecked />
            </label>

            <label className="flex items-center justify-between">
              <span>Push Notifications</span>
              <input type="checkbox" />
            </label>

            <label className="flex items-center justify-between">
              <span>Weekly Reports</span>
              <input type="checkbox" defaultChecked />
            </label>

          </div>

        </div>

        {/* Security */}

        <div className="bg-slate-900 p-6 rounded-2xl">

          <h2 className="text-xl font-semibold mb-4">
            Security
          </h2>

          <div className="space-y-4">

            <button className="bg-slate-800 px-5 py-3 rounded-xl hover:bg-slate-700 transition">
              Change Password
            </button>

            <button className="bg-red-500 px-5 py-3 rounded-xl hover:bg-red-600 transition">
              Logout
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Settings;