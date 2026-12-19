"use client";

import { useState, useMemo } from "react";

import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Search,
  Users,
  Mail,
  ShieldCheck,
  ShieldAlert,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  UserRound,
  CalendarDays,
  ArrowUpRight,
  RefreshCw,
} from "lucide-react";

export default function UsersTable({ users = [] }) {
  const [globalFilter, setGlobalFilter] = useState("");

  const verified = users.filter((user) => user.emailVerified).length;

  const unverified = users.length - verified;

  const stats = [
    {
      label: "Total Users",
      value: users.length,
      icon: Users,
      description: "All registered users",
      color: "bg-[#EAE7FA]",
      iconColor: "text-[#5B55B3]",
    },
    {
      label: "Verified Users",
      value: verified,
      icon: ShieldCheck,
      description: "Email verified accounts",
      color: "bg-[#E5F4ED]",
      iconColor: "text-[#399B73]",
    },
    {
      label: "Unverified Users",
      value: unverified,
      icon: ShieldAlert,
      description: "Pending verification",
      color: "bg-[#FFF0E7]",
      iconColor: "text-[#E99A62]",
    },
  ];

  const columns = useMemo(
    () => [
      {
        accessorKey: "name",
        header: "User Information",
        cell: ({ row }) => {
          const user = row.original;

          return (
            <div className="flex items-center gap-3 min-w-[190px]">
              <div className="h-11 w-11 rounded-full bg-[#EAE7FA] flex items-center justify-center text-[#5B55B3] font-bold text-sm shrink-0 overflow-hidden">
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name || "User"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  user.name?.charAt(0)?.toUpperCase() || "U"
                )}
              </div>

              <div className="min-w-0">
                <p className="font-semibold text-[#39345F] truncate">
                  {user.name || "Unknown User"}
                </p>
                <p className="text-xs text-[#AAA6C4] mt-1">
                  ID: {user._id?.slice(-6) || "—"}
                </p>
              </div>
            </div>
          );
        },
      },

      {
        accessorKey: "email",
        header: "Email Address",
        cell: ({ getValue }) => (
          <div className="flex items-center gap-2 min-w-[190px]">
            <Mail size={15} className="text-[#A29CCB] shrink-0" />
            <span className="text-[#77739F] text-sm">{getValue() || "—"}</span>
          </div>
        ),
      },

      {
        accessorKey: "phone",
        header: "Phone Number",
        cell: ({ getValue }) => (
          <span className="text-[#77739F] text-sm whitespace-nowrap">
            {getValue() || "—"}
          </span>
        ),
      },

      {
        accessorKey: "role",
        header: "User Role",
        cell: ({ getValue }) => (
          <span className="inline-flex items-center rounded-lg bg-[#F0EDFC] px-3 py-1.5 text-xs font-semibold text-[#5B55B3] capitalize">
            {getValue() || "User"}
          </span>
        ),
      },

      {
        accessorKey: "emailVerified",
        header: "Verification",
        cell: ({ getValue }) => {
          const isVerified = getValue();

          return isVerified ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F4ED] px-3 py-1.5 text-xs font-semibold text-[#399B73]">
              <ShieldCheck size={14} />
              Verified
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0E7] px-3 py-1.5 text-xs font-semibold text-[#DC8B50]">
              <ShieldAlert size={14} />
              Unverified
            </span>
          );
        },
      },

      {
        accessorKey: "createdAt",
        header: "Joined Date",
        cell: ({ getValue }) => (
          <div className="flex items-center gap-2 text-[#9691B9] text-sm whitespace-nowrap">
            <CalendarDays size={15} />
            {getValue()
              ? new Date(getValue()).toLocaleDateString("en-GB")
              : "—"}
          </div>
        ),
      },

      {
        id: "actions",
        header: "",
        cell: () => (
          <button
            type="button"
            aria-label="User actions"
            className="h-9 w-9 flex items-center justify-center rounded-xl text-[#9691B9] hover:bg-[#F0EDFC] hover:text-[#5B55B3] transition"
          >
            <MoreHorizontal size={20} />
          </button>
        ),
      },
    ],
    [],
  );

  const table = useReactTable({
    data: users,
    columns,
    state: {
      globalFilter,
    },
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: 8,
      },
    },
  });

  const filteredCount = table.getFilteredRowModel().rows.length;
  const currentRows = table.getRowModel().rows.length;

  return (
    <div className="space-y-7">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#9993C2] mb-2">
            <span>Dashboard</span>
            <span>/</span>
            <span className="text-[#5B55B3]">Users</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-[#39345F] tracking-tight">
            User Management
          </h1>

          <p className="text-sm text-[#9995B7] mt-2">
            Manage and monitor all registered users.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl bg-white border border-[#EAE7F7] px-4 py-3 shadow-sm">
          <div className="h-2 w-2 rounded-full bg-[#67C49A]" />
          <span className="text-xs font-semibold text-[#77739F]">
            User Management
          </span>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="group relative overflow-hidden rounded-2xl border border-[#EAE7F7] bg-white p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-[#9691B9]">
                    {item.label}
                  </p>

                  <h2 className="text-3xl font-bold text-[#39345F] mt-3">
                    {item.value}
                  </h2>

                  <p className="text-xs text-[#AAA6C4] mt-2">
                    {item.description}
                  </p>
                </div>

                <div
                  className={`h-12 w-12 rounded-2xl ${item.color} ${item.iconColor} flex items-center justify-center`}
                >
                  <Icon size={23} />
                </div>
              </div>

              <div className="absolute -right-7 -bottom-10 h-28 w-28 rounded-full bg-[#F7F5FF] opacity-60 group-hover:scale-125 transition-transform duration-500" />
            </div>
          );
        })}
      </div>

      {/* Users Table */}
      <div className="rounded-2xl border border-[#EAE7F7] bg-white shadow-sm overflow-hidden">
        {/* Table Header */}
        <div className="p-5 sm:p-6 border-b border-[#F0EDFC]">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-[#39345F]">All Users</h2>

                <span className="rounded-full bg-[#F0EDFC] px-2.5 py-1 text-[11px] font-bold text-[#5B55B3]">
                  {users.length}
                </span>
              </div>

              <p className="text-xs text-[#AAA6C4] mt-1">
                View and manage all registered accounts.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              {/* Search */}
              <div className="relative w-full sm:w-72">
                <Search
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#AAA6C4]"
                />

                <input
                  value={globalFilter ?? ""}
                  onChange={(e) => {
                    setGlobalFilter(e.target.value);
                    table.setPageIndex(0);
                  }}
                  placeholder="Search users..."
                  className="w-full rounded-xl border border-[#EAE7F7] bg-[#FAF9FF] py-3 pl-11 pr-4 text-sm text-[#39345F] outline-none placeholder:text-[#B8B4CC] transition focus:border-[#8B83D2] focus:ring-4 focus:ring-[#5B55B3]/10"
                />
              </div>

              <button
                type="button"
                onClick={() => setGlobalFilter("")}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#EAE7F7] px-4 py-3 text-sm font-semibold text-[#77739F] hover:bg-[#F7F5FF] hover:text-[#5B55B3] transition"
              >
                <RefreshCw size={15} />
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#F9F8FE]">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-[#9993C2] whitespace-nowrap"
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>

            <tbody className="divide-y divide-[#F3F1FA]">
              {table.getRowModel().rows.length ? (
                table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    className="transition-colors hover:bg-[#F9F8FE]"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-5 py-4">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={columns.length} className="py-16 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="h-14 w-14 rounded-2xl bg-[#F0EDFC] flex items-center justify-center">
                        <UserRound size={26} className="text-[#A29CCB]" />
                      </div>

                      <p className="font-semibold text-[#77739F]">
                        No users found
                      </p>

                      <p className="text-xs text-[#AAA6C4]">
                        Try searching with another keyword.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[#F0EDFC] px-5 py-5">
          <p className="text-xs text-[#9691B9]">
            Showing{" "}
            <span className="font-bold text-[#5B55B3]">{currentRows}</span> of{" "}
            <span className="font-bold text-[#5B55B3]">{filteredCount}</span>{" "}
            users
          </p>

          <div className="flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="h-9 w-9 flex items-center justify-center rounded-xl border border-[#EAE7F7] text-[#77739F] hover:bg-[#F0EDFC] hover:text-[#5B55B3] disabled:opacity-30 disabled:cursor-not-allowed transition"
              aria-label="Previous page"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex items-center gap-1">
              <span className="flex h-9 min-w-9 items-center justify-center rounded-xl bg-[#5B55B3] px-3 text-xs font-bold text-white">
                {table.getState().pagination.pageIndex + 1}
              </span>

              <span className="px-1 text-xs text-[#AAA6C4]">of</span>

              <span className="text-xs font-semibold text-[#77739F]">
                {Math.max(1, table.getPageCount())}
              </span>
            </div>

            <button
              type="button"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="h-9 w-9 flex items-center justify-center rounded-xl border border-[#EAE7F7] text-[#77739F] hover:bg-[#F0EDFC] hover:text-[#5B55B3] disabled:opacity-30 disabled:cursor-not-allowed transition"
              aria-label="Next page"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
