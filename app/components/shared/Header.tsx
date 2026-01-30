"use client";

import { useState, useRef, useEffect } from "react";
import { Search, Bell, User, Settings, LogOut } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="relative mx-6 mt-4">
      {/* GLOW LAYER */}
      <div
        className="absolute -inset-0.5 rounded-2xl
        bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400
        opacity-20 blur-xl"
      />

      {/* GLASS HEADER */}
      <div
        className="
          relative rounded-2xl
          bg-white/20 backdrop-blur-xl
          border border-white/30
          shadow-lg
          px-6 py-3
          flex items-center justify-between
        "
      >
        {/* LEFT */}
        <div>
          <p className="text-xs text-slate-600 font-medium leading-tight">
            Welcome back, Andrea 👋
          </p>
          <h1 className="text-lg font-semibold text-slate-900 leading-tight">
            Dashboard
          </h1>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <button
            className="w-9 h-9 rounded-full
            flex items-center justify-center
            bg-white/30 backdrop-blur-md
            border border-white/40
            hover:bg-white/40 transition"
          >
            <Search size={16} className="text-slate-700" />
          </button>

          {/* Notifications */}
          <button
            className="relative w-9 h-9 rounded-full
            flex items-center justify-center
            bg-white/30 backdrop-blur-md
            border border-white/40
            hover:bg-white/40 transition"
          >
            <Bell size={16} className="text-slate-700" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-teal-500 rounded-full" />
          </button>

          {/* Profile + Dropdown */}
          <div className="relative" ref={ref}>
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2 pl-1
              rounded-full hover:bg-white/30 transition"
            >
              <img
                src="https://i.pravatar.cc/40?img=12"
                alt="User"
                className="w-9 h-9 rounded-full object-cover border border-white/50 shadow"
              />
              <p className="text-sm font-medium text-slate-800 hidden md:block">
                Andrea Pirlo
              </p>
            </button>

            {/* DROPDOWN */}
            {open && (
              <div
                className="absolute right-0 mt-2 w-48
                bg-white/30 backdrop-blur-xl
                rounded-xl shadow-xl
                border border-white/40
                overflow-hidden z-50"
              >
                <div className="px-4 py-3 border-b border-white/30">
                  <p className="text-sm font-semibold text-slate-900">
                    Andrea Pirlo
                  </p>
                  <p className="text-xs text-slate-600">
                    Administrator
                  </p>
                </div>

                <button className="w-full px-4 py-2 flex items-center gap-2 text-sm text-slate-700 hover:bg-white/30">
                  <User size={15} /> Profile
                </button>

                <button className="w-full px-4 py-2 flex items-center gap-2 text-sm text-slate-700 hover:bg-white/30">
                  <Settings size={15} /> Settings
                </button>

                <button className="w-full px-4 py-2 flex items-center gap-2 text-sm text-red-600 hover:bg-red-200/30">
                  <LogOut size={15} /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
