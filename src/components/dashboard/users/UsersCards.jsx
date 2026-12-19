"use client";

import {
  Search,
  Mail,
  Phone,
  ShieldCheck,
  ShieldAlert,
  CalendarDays,
} from "lucide-react";

import { useState } from "react";

export default function UsersCards({ users = [] }) {
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((user) =>
    [user.name, user.email, user.phone, user.role]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Users Directory</h1>

        <p className="text-sm text-gray-500 mt-1">
          Browse and manage your registered members.
        </p>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-semibold text-gray-800">All Members</h2>

          <p className="text-xs text-gray-400 mt-1">
            {filteredUsers.length} users found
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search members..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-100"
          />
        </div>
      </div>

      {/* User Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredUsers.map((user) => (
          <div
            key={user._id}
            className="group bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-lg hover:border-lime-200 transition-all duration-300"
          >
            {/* Top */}
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-lime-100 text-lime-800 flex items-center justify-center text-lg font-bold">
                  {user.name?.charAt(0)?.toUpperCase()}
                </div>

                <div className="min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate">
                    {user.name}
                  </h3>

                  <span className="text-xs text-gray-400">
                    ID: {user._id?.slice(-6)}
                  </span>
                </div>
              </div>

              <span className="text-xs font-medium capitalize px-3 py-1 rounded-full bg-purple-50 text-purple-700">
                {user.role}
              </span>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-100 my-5" />

            {/* Information */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <Mail size={17} className="text-gray-400 shrink-0" />

                <span className="text-gray-600 truncate">{user.email}</span>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <Phone size={17} className="text-gray-400 shrink-0" />

                <span className="text-gray-600">
                  {user.phone || "Not provided"}
                </span>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <CalendarDays size={17} className="text-gray-400 shrink-0" />

                <span className="text-gray-600">
                  {user.createdAt
                    ? new Date(user.createdAt).toLocaleDateString("en-GB")
                    : "—"}
                </span>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
              {user.emailVerified ? (
                <span className="flex items-center gap-1.5 text-xs font-medium text-green-700">
                  <ShieldCheck size={16} />
                  Email Verified
                </span>
              ) : (
                <span className="flex items-center gap-1.5 text-xs font-medium text-orange-600">
                  <ShieldAlert size={16} />
                  Not Verified
                </span>
              )}

              <span className="text-xs text-gray-400 group-hover:text-lime-700 transition-colors">
                Member
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredUsers.length === 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 py-16 text-center">
          <Search className="mx-auto text-gray-300" size={35} />

          <h3 className="font-semibold text-gray-700 mt-3">No users found</h3>

          <p className="text-sm text-gray-400 mt-1">
            Try searching with another keyword.
          </p>
        </div>
      )}
    </div>
  );
}
