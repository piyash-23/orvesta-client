"use client";

import { useQuery } from "@tanstack/react-query";
import { Users, RefreshCw } from "lucide-react";
import UsersTable from "./UsersTable";

const API_BASE_URL = (process.env.NEXT_PUBLIC_SERVER_URL || "").replace(
  /\/$/,
  "",
);

export default function UsersContainer() {
  const {
    data: users = [],
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      if (!API_BASE_URL) {
        throw new Error("NEXT_PUBLIC_SERVER_URL is not configured");
      }

      const res = await fetch(`${API_BASE_URL}/api/users`, {
        method: "GET",
        credentials: "include",
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(
          errBody.message || `Failed to fetch users (${res.status})`,
        );
      }

      const result = await res.json();
      return result.users ?? result;
    },
  });

  if (isPending) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <div className="h-14 w-14 rounded-2xl bg-[#EAE7FA] flex items-center justify-center">
          <Users className="text-[#5B55B3] animate-pulse" size={28} />
        </div>
        <p className="text-sm font-medium text-[#77739F]">Loading users...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4 rounded-3xl bg-white border border-[#EAE7F7] p-8">
        <div className="h-14 w-14 rounded-2xl bg-red-50 flex items-center justify-center">
          <Users className="text-red-500" size={26} />
        </div>

        <div className="text-center">
          <h2 className="text-lg font-bold text-[#39345F]">
            Something went wrong
          </h2>
          <p className="text-sm text-gray-400 mt-1">{error.message}</p>
        </div>

        <button
          onClick={() => refetch()}
          className="flex items-center gap-2 rounded-xl bg-[#5B55B3] px-5 py-3 text-sm font-semibold text-white hover:bg-[#4F49A5] transition"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className={isFetching ? "opacity-80 transition-opacity" : ""}>
      <UsersTable users={users} />
    </div>
  );
}
