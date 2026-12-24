"use client";

import { Search, Bell, Menu } from "lucide-react";
import { useSession } from "@/lib/auth-client";

export default function TopNavbar() {
  const { data: session, isPending } = useSession();
  const user = session?.user || null;
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-gray-100 bg-[#F8F9FC] px-4 sm:px-6 lg:px-8">
      {/* Mobile Logo */}
      <div className="flex items-center gap-2 lg:hidden">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D5F36A] text-[#211F32]">
          <Menu size={20} />
        </div>

        <span className="font-bold text-[#211F32]">Orvesta</span>
      </div>

      {/* Search */}
      <div className="hidden max-w-md flex-1 items-center gap-3 rounded-full border border-gray-100 bg-white px-4 py-2.5 md:flex lg:ml-[250px]">
        <Search size={17} className="text-gray-400" />

        <input
          type="text"
          placeholder="Search courses..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
        />
      </div>

      {/* Right side */}
      <button className="flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#D5F36A] text-sm font-bold text-[#211F32]">
          {user?.image ? (
            <img
              src={user.image}
              alt={user?.name || "Profile"}
              className="h-full w-full object-cover"
            />
          ) : (
            user?.name?.charAt(0)?.toUpperCase() || "U"
          )}
        </div>

        <span className="hidden text-sm font-semibold text-[#211F32] sm:block">
          {user?.name || "User"}
        </span>
      </button>
    </header>
  );
}
