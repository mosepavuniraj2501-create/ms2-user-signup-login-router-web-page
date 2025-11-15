import React, { useState } from "react";

export default function UserDetail({ users, onDelete, onEdit }) {
  const [search, setSearch] = useState("");

  // Filter users by username
  const filteredUsers = users.filter((u) =>
    u.username.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">User Detail</h2>

      {/* Search box */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Search by username..."
          className="border p-2 rounded w-64"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Search
        </button>
      </div>

      {/* Table */}
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Username</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Password</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.length > 0 ? (
            filteredUsers.map((u, i) => (
              <tr key={i}>
                <td className="border p-2">{u.username}</td>
                <td className="border p-2">{u.email}</td>
                <td className="border p-2">{u.password}</td>
                <td className="border p-2 flex gap-2">
                  {/* Edit button */}
                  <button
                    className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                    onClick={() =>
                      onEdit(i, {
                        ...u,
                        username:
                          prompt("Edit username:", u.username) || u.username,
                        email: prompt("Edit email:", u.email) || u.email,
                        password:
                          prompt("Edit password:", u.password) || u.password,
                      })
                    }
                  >
                    Edit
                  </button>

                  {/* Delete button */}
                  <button
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                    onClick={() => onDelete(i)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center p-4 text-gray-500">
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
