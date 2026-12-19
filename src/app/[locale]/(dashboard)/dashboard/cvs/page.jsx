"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Users,
  FileCheck,
  FileX,
  Download,
  FileText,
  File,
  ChevronLeft,
  ChevronRight,
  Loader2,
  RefreshCw,
  ShieldAlert,
  CalendarDays,
} from "lucide-react";

const API_URL = process.env.SERVER_URL || "http://localhost:5000";

export default function CVManagementPage() {
  const [users, setUsers] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalUploaded, setTotalUploaded] = useState(0);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(null);
  const [error, setError] = useState("");

  const pageSize = 8;

  // Fetch all users and CV information
  const fetchUsers = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${API_URL}/api/admin/cvs`, {
        method: "GET",
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          res.status === 403
            ? "You don't have permission to access this page."
            : data.message || "Failed to load users",
        );
      }

      setUsers(data.users || []);
      setTotalUsers(data.totalUsers || 0);
      setTotalUploaded(data.totalUploaded || 0);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Search
  const filteredUsers = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) return users;

    return users.filter(
      (user) =>
        user.name?.toLowerCase().includes(query) ||
        user.email?.toLowerCase().includes(query) ||
        user.cv?.fileName?.toLowerCase().includes(query),
    );
  }, [users, search]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / pageSize));

  const currentUsers = filteredUsers.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );

  useEffect(() => {
    setPage(1);
  }, [search]);

  // Download CV
  const handleDownload = async (userId) => {
    try {
      setDownloading(userId);

      const res = await fetch(
        `${API_URL}/api/admin/cvs/${encodeURIComponent(userId)}/download`,
        {
          method: "GET",
          credentials: "include",
        },
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Download failed");
      }

      if (!data.url) {
        throw new Error("Download URL not found");
      }

      const link = document.createElement("a");
      link.href = data.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.click();
    } catch (err) {
      alert(err.message);
    } finally {
      setDownloading(null);
    }
  };

  const formatSize = (bytes) => {
    if (!bytes) return "Unknown size";

    return bytes >= 1024 * 1024
      ? `${(bytes / (1024 * 1024)).toFixed(2)} MB`
      : `${(bytes / 1024).toFixed(1)} KB`;
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getInitial = (name) => name?.charAt(0)?.toUpperCase() || "U";

  return (
    <div className="min-h-screen bg-[#F7F7FC] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#746CC4]">
              <Users size={15} />
              Admin Dashboard
            </div>

            <h1 className="mt-2 text-2xl font-bold text-[#211F32] sm:text-3xl">
              CV Management
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage and download CVs submitted by registered users.
            </p>
          </div>

          <button
            onClick={fetchUsers}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl border border-[#E6E3F4] bg-white px-4 py-3 text-sm font-semibold text-[#514B9F] shadow-sm transition hover:bg-[#F3F1FF] disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            icon={<Users size={22} />}
            label="Total Users"
            value={totalUsers}
            color="bg-[#EEECFF] text-[#6259B6]"
          />

          <StatCard
            icon={<FileCheck size={22} />}
            label="Uploaded CVs"
            value={totalUploaded}
            color="bg-green-100 text-green-700"
          />

          <StatCard
            icon={<FileX size={22} />}
            label="Without CV"
            value={Math.max(0, totalUsers - totalUploaded)}
            color="bg-orange-100 text-orange-600"
          />
        </div>

        {/* Main Container */}
        <div className="overflow-hidden rounded-2xl border border-[#EAE8F3] bg-white shadow-sm">
          {/* Search Header */}
          <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-bold text-[#211F32]">All Registered Users</h2>

              <p className="mt-1 text-xs text-gray-400">
                {filteredUsers.length} users found
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, email or CV..."
                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#746CC4] focus:ring-2 focus:ring-[#746CC4]/10"
              />
            </div>
          </div>

          {/* Loading */}
          {loading ? (
            <div className="flex min-h-72 flex-col items-center justify-center gap-3">
              <Loader2 size={30} className="animate-spin text-[#746CC4]" />
              <p className="text-sm text-gray-500">Loading users...</p>
            </div>
          ) : error ? (
            /* Error */
            <div className="flex min-h-72 flex-col items-center justify-center p-6 text-center">
              <div className="rounded-full bg-red-50 p-4 text-red-500">
                <ShieldAlert size={28} />
              </div>

              <h3 className="mt-4 font-bold text-gray-800">
                Unable to load CVs
              </h3>

              <p className="mt-2 max-w-md text-sm text-red-500">{error}</p>

              <button
                onClick={fetchUsers}
                className="mt-5 rounded-xl bg-[#514B9F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#413B88]"
              >
                Try Again
              </button>
            </div>
          ) : (
            <>
              {/* User List */}
              <div className="divide-y divide-gray-100">
                {currentUsers.length > 0 ? (
                  currentUsers.map((user) => (
                    <UserCVCard
                      key={user.userId}
                      user={user}
                      formatSize={formatSize}
                      formatDate={formatDate}
                      getInitial={getInitial}
                      downloading={downloading}
                      onDownload={handleDownload}
                    />
                  ))
                ) : (
                  <div className="py-16 text-center">
                    <Users size={35} className="mx-auto text-gray-300" />

                    <p className="mt-3 font-semibold text-gray-600">
                      No users found
                    </p>

                    <p className="mt-1 text-sm text-gray-400">
                      Try another search keyword.
                    </p>
                  </div>
                )}
              </div>

              {/* Pagination */}
              {filteredUsers.length > 0 && (
                <div className="flex flex-col gap-3 border-t border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-gray-500">
                    Showing{" "}
                    {Math.min((page - 1) * pageSize + 1, filteredUsers.length)}
                    {" - "}
                    {Math.min(page * pageSize, filteredUsers.length)}
                    {" of "}
                    {filteredUsers.length} users
                  </p>

                  <div className="flex items-center justify-center gap-3">
                    <button
                      disabled={page === 1}
                      onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                      className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-50 disabled:opacity-40"
                    >
                      <ChevronLeft size={18} />
                    </button>

                    <span className="text-sm font-semibold text-[#514B9F]">
                      {page} / {totalPages}
                    </span>

                    <button
                      disabled={page >= totalPages}
                      onClick={() =>
                        setPage((prev) => Math.min(totalPages, prev + 1))
                      }
                      className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-50 disabled:opacity-40"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ======================================
// STAT CARD
// ======================================

function StatCard({ icon, label, value, color }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-[#EAE8F3] bg-white p-5 shadow-sm">
      <div className={`rounded-xl p-3 ${color}`}>{icon}</div>

      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <h2 className="mt-1 text-2xl font-bold text-[#211F32]">{value}</h2>
      </div>
    </div>
  );
}

// ======================================
// USER CV CARD
// ======================================

function UserCVCard({
  user,
  formatSize,
  formatDate,
  getInitial,
  downloading,
  onDownload,
}) {
  const hasCV = Boolean(user.cv?.fileName);

  const isDownloading = downloading === user.userId;

  return (
    <div className="flex flex-col gap-4 p-5 transition hover:bg-[#FAF9FF] sm:flex-row sm:items-center sm:justify-between">
      {/* User Information */}
      <div className="flex min-w-0 items-center gap-3 sm:w-[40%]">
        {user.image ? (
          <img
            src={user.image}
            alt={user.name}
            className="h-12 w-12 shrink-0 rounded-full border border-gray-100 object-cover"
          />
        ) : (
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EEECFF] text-lg font-bold text-[#514B9F]">
            {getInitial(user.name)}
          </div>
        )}

        <div className="min-w-0">
          <h3 className="truncate text-sm font-bold text-[#211F32]">
            {user.name}
          </h3>

          <p className="mt-1 truncate text-xs text-gray-500">{user.email}</p>

          <p className="mt-1 text-[11px] text-gray-400">
            ID: {user.userId.slice(-8)}
          </p>
        </div>
      </div>

      {/* CV Information */}
      <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {hasCV ? (
          <>
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0EEFF] text-[#6259B6]">
                {user.cv.mimeType === "application/pdf" ? (
                  <FileText size={22} />
                ) : (
                  <File size={22} />
                )}
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-gray-800">
                  {user.cv.fileName}
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  {formatSize(user.cv.size)} · {formatDate(user.cv.uploadedAt)}
                </p>
              </div>
            </div>

            <button
              onClick={() => onDownload(user.userId)}
              disabled={isDownloading}
              className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#514B9F] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#413B88] disabled:opacity-60"
            >
              {isDownloading ? (
                <Loader2 size={15} className="animate-spin" />
              ) : (
                <Download size={15} />
              )}

              {isDownloading ? "Preparing..." : "Download CV"}
            </button>
          </>
        ) : (
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
              <FileX size={21} />
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-600">
                No CV Uploaded
              </p>

              <p className="mt-1 text-xs text-gray-400">
                This user hasn't uploaded a CV yet.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
