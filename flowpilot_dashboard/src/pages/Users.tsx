import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { getUsers } from "../api/usersApi";

interface User {
  _id: string;
  name: string;
  email: string;
  createdAt?: string;
}

const Users = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
       const data = await getUsers();
setUsers(data);
      } catch (error) {
        console.error("Failed to fetch users", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="text-center text-xl">
        Loading users...
      </div>
    );
  }

  return (
    <div>

      <div className="flex items-center justify-between mb-6">

        <div>
          <h1 className="text-4xl font-bold">
            Users Management
          </h1>

          <p className="text-slate-400 mt-2">
            Total Users: {users.length}
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-900 px-4 py-3 rounded-xl">

          <Search size={18} className="text-slate-400" />

          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent outline-none"
          />

        </div>

      </div>

      <div className="bg-slate-900 rounded-2xl overflow-hidden">

        <table className="w-full">

<thead>
  <tr className="border-b border-slate-800">
    <th className="text-left p-4">Name</th>
    <th className="text-left p-4">Email</th>
    <th className="text-left p-4">Joined</th>
    <th className="text-left p-4">Action</th>
  </tr>
</thead>

          <tbody>

            {users
              .filter((user) =>
                user.name
                  .toLowerCase()
                  .includes(search.toLowerCase())
              )
              .map((user) => (
                <tr
                  key={user._id}
                  className="border-b border-slate-800 hover:bg-slate-800 transition"
                >

                  <td className="p-4 flex items-center gap-3">

                    <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold">
                      {user.name.charAt(0)}
                    </div>

                    {user.name}

                  </td>

                 <td className="p-4 text-slate-400">
  {user.email}
</td>

<td className="p-4 text-slate-400">
  {user.createdAt
    ? new Date(user.createdAt).toLocaleDateString()
    : "N/A"}
</td>

<td className="p-4">

                    <button
                      onClick={() => setSelectedUser(user)}
                      className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                    >
                      View
                    </button>

                  </td>

                </tr>
              ))}

          </tbody>

        </table>

      </div>

      {/* Modal */}

      {selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

          <div className="bg-slate-900 p-8 rounded-2xl w-[400px]">

            <h2 className="text-2xl font-bold mb-6">
              User Details
            </h2>

            <div className="space-y-4">

              <div>
                <p className="text-slate-400">Name</p>
                <p>{selectedUser.name}</p>
              </div>

              <div>
                <p className="text-slate-400">Email</p>
                <p>{selectedUser.email}</p>
              </div>

              <div>
  <p className="text-slate-400">Joined</p>
  <p>
    {selectedUser.createdAt
      ? new Date(
          selectedUser.createdAt
        ).toLocaleDateString()
      : "N/A"}
  </p>
</div>

              <div>
                <p className="text-slate-400">User ID</p>
                <p>{selectedUser._id}</p>
              </div>

            </div>

            <button
              onClick={() => setSelectedUser(null)}
              className="mt-6 bg-red-500 px-5 py-2 rounded-lg hover:bg-red-600 transition"
            >
              Close
            </button>

          </div>

        </div>
      )}

    </div>
  );
};

export default Users;