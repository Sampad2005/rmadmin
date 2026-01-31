"use client";

import {
  LayoutDashboard,
  Calendar,
  Users,
  Shield,
  TrendingUp,
  HelpCircle,
  Settings,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="relative w-72 h-[calc(100vh-2rem)] m-4">
      {/* GLOW */}
      <div
        className="absolute -inset-0.5 rounded-2xl
        bg-gradient-to-b from-cyan-400 via-blue-400 to-purple-400
        opacity-20 blur-xl"
      />

      {/* GLASS CONTAINER */}
      <div
        className="
          relative h-full
          bg-white/20 backdrop-blur-xl
          border border-white/30
          rounded-2xl
          shadow-xl
          flex flex-col p-6
        "
      >
        {/* Logo / Brand */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-teal-700">
            RMDOCTO
          </h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1">
          <NavLink
            href="/"
            icon={<LayoutDashboard size={20} />}
            label="Dashboard"
            active={pathname === "/" || pathname === "/dashboard"}
          />
          <NavLink
            href="/events"
            icon={<Calendar size={20} />}
            label="Attendence"
            active={pathname === "/events"}
          />
          <NavLink
            href="/members"
            icon={<Users size={20} />}
            label="Employs"
            active={pathname === "/members"}
          />
          <NavLink
            href="/roles"
            icon={<Shield size={20} />}
            label="Roles"
            active={pathname === "/roles"}
          />
          <NavLink
            href="/analytics"
            icon={<TrendingUp size={20} />}
            label="Analytics"
            active={pathname === "/analytics"}
          />
          <NavLink
            href="/support"
            icon={<HelpCircle size={20} />}
            label="Support"
            active={pathname === "/support"}
          />
          <NavLink
            href="/settings"
            icon={<Settings size={20} />}
            label="Settings"
            active={pathname === "/settings"}
          />
        </nav>

        {/* Logout */}
        <div className="flex items-center gap-3 text-slate-700 hover:text-slate-900 cursor-pointer transition">
          <LogOut size={20} />
          <span className="text-sm font-medium">Logout</span>
        </div>
      </div>
    </div>
  );
}

function NavLink({
  href,
  icon,
  label,
  active = false,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <Link href={href}>
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition
        ${
          active
            ? "bg-gradient-to-r from-teal-500/90 to-cyan-500/90 text-white shadow-md"
            : "text-slate-700 hover:bg-white/30"
        }`}
      >
        {icon}
        <span className="font-medium text-sm">{label}</span>
      </div>
    </Link>
  );
}
