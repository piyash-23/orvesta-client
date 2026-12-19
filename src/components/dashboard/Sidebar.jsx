"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Users,
  Bell,
  UserRound,
  Activity,
  Settings,
  FileText,
} from "lucide-react";

import logo from "../../../public/logo.png";

const menuItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "User Roles & Permissions",
    href: "/dashboard/users",
    icon: Users,
  },
  {
    name: "CV Management",
    href: "/dashboard/cvs",
    icon: FileText,
  },
  {
    name: "Notifications",
    href: "/dashboard/notifications",
    icon: Bell,
  },
  {
    name: "My Profile",
    href: "/dashboard/profile",
    icon: UserRound,
  },
  {
    name: "Activity Log",
    href: "/dashboard/log",
    icon: Activity,
  },
  {
    name: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const locale = pathname.split("/")[1] || "en";

  return (
    <aside className="hidden lg:flex fixed left-0 top-0 z-40 h-screen w-[260px] flex-col bg-[#5B55B3] px-5 py-7 text-white">
      {/* Logo */}
      <Link href={`/${locale}/`} className="mb-12 flex items-center gap-3 px-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-md">
          <Image
            src={logo}
            alt="Orvesta Logo"
            width={40}
            height={40}
            className="h-9 w-9 object-contain"
          />
        </div>

        <span className="text-2xl font-bold tracking-tight">Orvesta</span>
      </Link>

      {/* Navigation */}
      <div className="mb-4 px-3">
        <p className="text-[10px] font-semibold uppercase tracking-[2px] text-white/50">
          Main Menu
        </p>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          const isActive =
            pathname === `/${locale}${item.href}` ||
            (item.href !== "/dashboard" &&
              pathname.startsWith(`/${locale}${item.href}`));

          return (
            <Link
              key={item.name}
              href={`/${locale}${item.href}`}
              aria-current={isActive ? "page" : undefined}
              className={`group flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium transition-all duration-300 ${
                isActive
                  ? "bg-white text-[#5B55B3] shadow-lg shadow-[#39347D]/20"
                  : "text-white/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon
                size={20}
                strokeWidth={isActive ? 2.5 : 2}
                className="shrink-0"
              />

              <span>{item.name}</span>

              {isActive && (
                <span className="ml-auto h-2 w-2 rounded-full bg-[#A99BEF]" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Info */}
      <div className="mt-auto rounded-2xl border border-white/10 bg-white/10 p-4">
        <p className="text-sm font-semibold text-white">Orvesta Dashboard</p>
        <p className="mt-1 text-xs text-white/60">
          Manage everything in one place.
        </p>
      </div>
    </aside>
  );
}
