"use client";

import { useMemo, useState } from "react";

export default function ActivityList({ activities, locale }) {
  const [search, setSearch] = useState("");

  const filteredActivities = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return activities;

    return activities.filter((activity) => {
      const title = activity.title?.[locale] || activity.title?.en || "";

      return (
        title.toLowerCase().includes(query) ||
        activity.code.toLowerCase().includes(query)
      );
    });
  }, [activities, locale, search]);

  return (
    <div>
      {/* Search */}
      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md">
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8993A3]"
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search activities or codes..."
            className="w-full border border-[#E0E5ED] bg-white py-3.5 pl-11 pr-4 text-xs text-[#10294B] outline-none transition placeholder:text-[#9AA4B2] focus:border-[#B69A55]"
          />
        </div>

        <p className="text-xs text-[#718096]">
          Showing{" "}
          <span className="font-bold text-[#10294B]">
            {filteredActivities.length}
          </span>{" "}
          of {activities.length} activities
        </p>
      </div>

      {/* Activity Cards */}
      {filteredActivities.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredActivities.map((activity, index) => {
            const title = activity.title?.[locale] || activity.title?.en || "";

            return (
              <article
                key={activity.code}
                className="group border border-[#E7EAF0] bg-white p-5 transition duration-300 hover:border-[#C2AA72]"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#B69A55]">
                    ACTIVITY {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="bg-[#F1F4FA] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#10294B]">
                    {activity.code}
                  </span>
                </div>

                <h3 className="text-sm font-bold leading-6 text-[#10294B] transition group-hover:text-[#A78B48]">
                  {title}
                </h3>

                <div className="mt-5 h-px w-8 bg-[#B69A55] transition-all duration-300 group-hover:w-16" />
              </article>
            );
          })}
        </div>
      ) : (
        <div className="border border-[#E7EAF0] bg-white px-5 py-16 text-center">
          <h3 className="text-lg font-bold text-[#10294B]">
            No Activities Found
          </h3>
          <p className="mt-2 text-xs text-[#718096]">
            Try another activity name or code.
          </p>
        </div>
      )}
    </div>
  );
}
