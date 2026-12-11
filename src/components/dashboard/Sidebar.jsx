"use client";

import Link from "next/link";
import logo from "../../../public/logo.png";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  Activity,
  Bell,
  Settings,
} from "lucide-react";
import Image from "next/image";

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
    name: "Notifications",
    href: "/dashboard/notifications",
    icon: Bell,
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
    <aside className="hidden lg:flex fixed left-0 top-0 z-40 h-screen w-[250px] flex-col bg-[#211F32] px-4 py-5 text-white">
      {/* Logo */}
      <Link href={`/${locale}/`} className="mb-10 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#211F32]">
          <Image src={logo} alt="Orvesta Logo" width={40} height={40} />
        </div>

        <span className="text-xl font-bold tracking-tight">Orvesta</span>
      </Link>

      {/* Navigation */}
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
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-[#D5F36A] text-[#211F32] shadow-lg"
                  : "text-gray-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={19} strokeWidth={2} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
