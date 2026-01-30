"use client";

import { useState } from "react";
import Sidebar from "@/app/components/shared/Sidebar";
import Header from "@/app/components/shared/Header";
import {
  Search,
  Users,
  ShieldCheck,
  UserCog,
} from "lucide-react";

/* ================= DATA ================= */
const users = [
  {
    name: "Sarah Johnson",
    initials: "SJ",
    role: "Admin",
    email: "sarah.johnson@example.com",
  },
  {
    name: "Michael Chen",
    initials: "MC",
    role: "Organizer",
    email: "michael.chen@example.com",
  },
  {
    name: "Emily Davis",
    initials: "ED",
    role: "Coordinator",
    email: "emily.davis@example.com",
  },
  {
    name: "James Wilson",
    initials: "JW",
    role: "Volunteer",
    email: "james.wilson@example.com",
  },
  {
    name: "Lisa Brown",
    initials: "LB",
    role: "Member",
    email: "lisa.brown@example.com",
  },
  {
    name: "David Martinez",
    initials: "DM",
    role: "Volunteer",
    email: "david.martinez@example.com",
  },
  {
    name: "Jennifer Taylor",
    initials: "JT",
    role: "Organizer",
    email: "jennifer.taylor@example.com",
  },
  {
    name: "Robert Anderson",
    initials: "RA",
    role: "Member",
    email: "robert.anderson@example.com",
  },
];

const roles = ["All Roles", "Admin", "Organizer", "Coordinator", "Volunteer", "Member"];

export default function RolesPage() {
  const [search, setSearch] = useState("");
  const [activeRole, setActiveRole] = useState("All Roles");

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      `${u.name} ${u.email} ${u.role}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesRole =
      activeRole === "All Roles" || u.role === activeRole;

    return matchesSearch && matchesRole;
  });

  return (
    <div className="flex h-screen bg-gradient-to-br from-cyan-100 via-blue-100 to-purple-100 overflow-hidden">

      {/* ===== SIDEBAR (FIXED) ===== */}
      <div className="shrink-0">
        <Sidebar />
      </div>

      {/* ===== MAIN AREA ===== */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        {/* ===== SCROLL AREA ===== */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-[1600px] mx-auto space-y-8">

            {/* ===== HEADER ===== */}
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Roles</h1>
              <p className="text-sm text-slate-700">
                Manage user roles, permissions and designations
              </p>
            </div>

            {/* ===== STATS ===== */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatCard title="Total Users" value="8" icon="users" />
              <StatCard title="Admins" value="1" icon="admin" />
              <StatCard title="Organizers" value="2" icon="organizer" />
            </div>

            {/* ===== SEARCH + FILTER ===== */}
            <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
              <div className="relative w-full md:w-80">
                <Search
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search users..."
                  className="w-full pl-11 pr-4 py-2.5 rounded-2xl
                  bg-white/90 border border-slate-300
                  shadow-sm text-sm text-slate-800
                  placeholder:text-slate-500
                  outline-none focus:ring-2 focus:ring-cyan-400"
                />
              </div>

              <select
                value={activeRole}
                onChange={(e) => setActiveRole(e.target.value)}
                className="px-4 py-2.5 rounded-xl
                bg-white/90 border border-slate-300
                text-sm text-slate-700 shadow-sm outline-none"
              >
                {roles.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </div>

            {/* ===== USERS LIST ===== */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredUsers.map((u, index) => (
                <div
                  key={index}
                  className="bg-white/90 border border-slate-200
                  rounded-2xl shadow-md hover:shadow-lg transition p-6
                  flex items-center gap-4"
                >
                  {/* Avatar */}
                  <div className="w-12 h-12 rounded-full
                    bg-gradient-to-r from-teal-500 to-cyan-500
                    flex items-center justify-center
                    text-white font-bold">
                    {u.initials}
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900">
                      {u.name}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {u.email}
                    </p>
                  </div>

                  {/* Role */}
                  <span
                    className={`px-3 py-1 text-xs rounded-full font-medium
                    ${
                      u.role === "Admin"
                        ? "bg-red-100 text-red-700"
                        : u.role === "Organizer"
                        ? "bg-blue-100 text-blue-700"
                        : u.role === "Coordinator"
                        ? "bg-purple-100 text-purple-700"
                        : u.role === "Volunteer"
                        ? "bg-green-100 text-green-700"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {u.role}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}

/* ===== STAT CARD ===== */
function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: "users" | "admin" | "organizer";
}) {
  return (
    <div className="bg-white/90 border border-slate-200
      rounded-2xl shadow-md p-6 flex items-center gap-4">
      <div className="p-3 rounded-xl bg-cyan-100 text-cyan-700">
        {icon === "users" && <Users size={24} />}
        {icon === "admin" && <ShieldCheck size={24} />}
        {icon === "organizer" && <UserCog size={24} />}
      </div>
      <div>
        <p className="text-sm text-slate-700 font-medium">{title}</p>
        <p className="text-3xl font-bold text-slate-900">{value}</p>
      </div>
    </div>
  );
}
