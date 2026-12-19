"use client";

import Link from "next/link";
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

const navItems = [
  {
    name: "Dashboard",
    shortName: "Home",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "User Roles & Permissions",
    shortName: "Users",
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
    shortName: "Alerts",
    href: "/dashboard/notifications",
    icon: Bell,
  },
  {
    name: "My Profile",
    shortName: "Profile",
    href: "/dashboard/profile",
    icon: UserRound,
  },
  {
    name: "Activity Log",
    shortName: "Activity",
    href: "/dashboard/log",
    icon: Activity,
  },
  {
    name: "Settings",
    shortName: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

export default function MobileNav() {
  const pathname = usePathname();
  const locale = pathname.split("/")[1] || "en";

  return (
    <nav className="fixed bottom-0 left-0 z-50 w-full border-t border-[#EAE7F7] bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-5px_25px_rgba(79,73,165,0.10)] backdrop-blur-xl lg:hidden">
      <div className="flex w-full items-center justify-between gap-1 overflow-x-auto px-2 pt-2 pb-1">
        {navItems.map((item) => {
          const Icon = item.icon;

          const isActive =
            pathname === `/${locale}${item.href}` ||
            (item.href !== "/dashboard" &&
              pathname.startsWith(`/${locale}${item.href}`));

          return (
            <Link
              key={item.name}
              href={`/${locale}${item.href}`}
              aria-label={item.name}
              aria-current={isActive ? "page" : undefined}
              className="flex min-w-[52px] flex-1 flex-col items-center justify-center gap-1"
            >
              <div
                className={`flex h-9 w-10 items-center justify-center rounded-xl transition-all duration-300 ${
                  isActive
                    ? "bg-[#5B55B3] text-white shadow-md shadow-[#5B55B3]/25"
                    : "text-[#9691B9] hover:bg-[#F2F0FC]"
                }`}
              >
                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              </div>

              <span
                className={`max-w-full truncate text-[9px] font-semibold ${
                  isActive ? "text-[#5B55B3]" : "text-[#9691B9]"
                }`}
              >
                {item.shortName}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
