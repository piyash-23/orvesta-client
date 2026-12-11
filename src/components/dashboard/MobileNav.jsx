"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Activity, Settings, UserRound } from "lucide-react";

const navItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "User Roles & Permissions",
    href: "/dashboard/users",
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

export default function MobileNav() {
  const pathname = usePathname();
  const locale = pathname.split("/")[1] || "en";

  return (
    <nav className="fixed bottom-0 left-0 z-50 w-full border-t border-gray-200 bg-white/95 px-2 pb-[max(10px,env(safe-area-inset-bottom))] pt-2 shadow-[0_-5px_25px_rgba(0,0,0,0.06)] backdrop-blur-lg lg:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-around">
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
              className="flex min-w-0 flex-1 flex-col items-center gap-1 py-1"
            >
              <div
                className={`flex h-9 w-12 items-center justify-center rounded-full transition-all duration-200 ${
                  isActive ? "bg-[#D5F36A] text-[#211F32]" : "text-gray-400"
                }`}
              >
                <Icon size={21} strokeWidth={2} />
              </div>

              <span
                className={`text-[10px] font-semibold ${
                  isActive ? "text-[#211F32]" : "text-gray-400"
                }`}
              >
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
