export default function UsersTable({ users, onSelect, onDelete }) {
  return (
    <div className="bg-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl">
      <h2 className="text-lg sm:text-xl font-semibold mb-4">
        All Users
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left">
          <thead className="border-b border-slate-700 text-sm sm:text-base text-slate-400">
            <tr>
              <th className="py-3 pr-4">Name</th>
              <th className="pr-4">Email</th>
              <th className="pr-4">Created</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user._id}
                className="border-b border-slate-700 transition hover:bg-slate-700"
              >
                <td className="py-3 pr-4 font-medium">{user.name}</td>

                <td className="pr-4 break-all text-sm text-slate-300">
                  {user.email}
                </td>

                <td className="pr-4 text-sm text-slate-300">
                  {user.createdAt
                    ? new Date(user.createdAt).toLocaleDateString()
                    : "N/A"}
                </td>

                <td className="py-3">
                  <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
                    <button
                      onClick={() => onSelect(user)}
                      className="w-full rounded-lg bg-blue-600 px-3 py-1 text-sm hover:bg-blue-700 sm:w-auto"
                    >
                      View
                    </button>

                    <button
                      onClick={() => onDelete(user.id)}
                      className="w-full rounded-lg bg-red-600 px-3 py-1 text-sm hover:bg-red-700 sm:w-auto"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {users.length === 0 && (
              <tr>
                <td colSpan="4" className="py-6 text-center text-slate-400">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}