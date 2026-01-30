"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/app/components/shared/Sidebar";
import Header from "@/app/components/shared/Header";
import {
  Search,
  PlusCircle,
  Users,
  ShieldCheck,
  Clock,
  MoreVertical,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

/* ================= DATA ================= */
const members = [
  {
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    role: "Admin",
    status: "Active",
    phone: "+1 (555) 123-4567",
    department: "Management",
    events: 24,
    joined: "Jan 2024",
  },
  {
    name: "Michael Chen",
    email: "michael.chen@example.com",
    role: "Organizer",
    status: "Active",
    phone: "+1 (555) 234-5678",
    department: "Operations",
    events: 18,
    joined: "Feb 2024",
  },
  {
    name: "Emily Davis",
    email: "emily.davis@example.com",
    role: "Coordinator",
    status: "Active",
    phone: "+1 (555) 345-6789",
    department: "Marketing",
    events: 15,
    joined: "Mar 2024",
  },
  {
    name: "James Wilson",
    email: "james.wilson@example.com",
    role: "Volunteer",
    status: "Active",
    phone: "+1 (555) 456-7890",
    department: "Support",
    events: 12,
    joined: "Apr 2024",
  },
];

export default function MembersPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  /* Close menu on outside click */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const filteredMembers = members.filter((m) =>
    `${m.name} ${m.email} ${m.role}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-gradient-to-br from-cyan-100 via-blue-100 to-purple-100 overflow-hidden">

      {/* ===== SIDEBAR ===== */}
      <Sidebar />

      {/* ===== RIGHT SIDE ===== */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-[1600px] mx-auto space-y-8">

            {/* ===== HEADER ===== */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  Members
                </h1>
                <p className="text-sm text-slate-700">
                  Manage team members, roles and permissions
                </p>
              </div>

              <button
                onClick={() => router.push("members/add")}
                className="flex items-center gap-2 px-4 py-2 rounded-xl
                bg-gradient-to-r from-teal-500 to-cyan-500
                text-white font-semibold shadow-md hover:opacity-90 transition"
              >
                <PlusCircle size={18} />
                Add Member
              </button>
            </div>

            {/* ===== STATS ===== */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatCard title="Total Members" value="8" icon="users" />
              <StatCard title="Active" value="6" icon="active" />
              <StatCard title="Pending" value="1" icon="pending" />
            </div>

            {/* ===== SEARCH ===== */}
            <div className="relative w-full md:w-80">
              <Search
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search members..."
                className="w-full pl-11 pr-4 py-2.5 rounded-2xl
                bg-white/90 border border-slate-300 shadow-sm
                text-sm outline-none focus:ring-2 focus:ring-cyan-400"
              />
            </div>

            {/* ===== MEMBERS GRID ===== */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredMembers.map((m, index) => (
                <div
                  key={index}
                  className="relative bg-white/90 rounded-2xl
                  border border-slate-200 shadow-md
                  hover:shadow-lg transition p-6 space-y-4"
                >
                  {/* MENU */}
                  <div className="absolute top-4 right-4" ref={menuRef}>
                    <button
                      onClick={() =>
                        setOpenMenu(openMenu === index ? null : index)
                      }
                      className="w-8 h-8 bg-black/40 rounded-full
                      flex items-center justify-center text-white"
                    >
                      <MoreVertical size={16} />
                    </button>

                    {openMenu === index && (
                      <div
                        className="absolute right-0 mt-2 w-40 bg-white
                        rounded-xl shadow-lg border border-slate-200 z-50"
                      >
                        <MenuBtn icon={<Eye size={14} />} text="View Profile" />
                        <MenuBtn icon={<Pencil size={14} />} text="Edit Member" />
                        <MenuBtn icon={<ShieldCheck size={14} />} text="Change Role" />
                        <MenuBtn
                          icon={<Trash2 size={14} />}
                          text="Delete Member"
                          danger
                        />
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg text-slate-900">
                      {m.name}
                    </h3>
                    <p className="text-sm text-slate-700">{m.email}</p>
                  </div>

                  <div className="flex gap-2 flex-wrap">
                    <Tag text={m.role} color="blue" />
                    <Tag text={m.department} color="purple" />
                    <Tag text={m.status} color="green" />
                  </div>

                  <div className="border-t border-slate-200 pt-3
                  text-sm text-slate-700 space-y-1">
                    <p><b>Phone:</b> {m.phone}</p>
                    <p><b>Events:</b> {m.events}</p>
                    <p className="text-slate-600">
                      <b>Joined:</b> {m.joined}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}

/* ===== COMPONENTS ===== */

function StatCard({ title, value, icon }: any) {
  return (
    <div className="bg-white/90 border border-slate-200 rounded-2xl
    shadow-md p-6 flex items-center gap-4">
      <div className="p-3 rounded-xl bg-cyan-100 text-cyan-700">
        {icon === "users" && <Users size={24} />}
        {icon === "active" && <ShieldCheck size={24} />}
        {icon === "pending" && <Clock size={24} />}
      </div>
      <div>
        <p className="text-sm font-medium text-slate-700">{title}</p>
        <p className="text-3xl font-bold text-slate-900">{value}</p>
      </div>
    </div>
  );
}

function MenuBtn({ icon, text, danger }: any) {
  return (
    <button
      className={`w-full px-4 py-2 flex items-center gap-2 text-sm
      ${danger
        ? "text-red-600 hover:bg-red-100"
        : "text-slate-700 hover:bg-slate-100"}`}
    >
      {icon} {text}
    </button>
  );
}

function Tag({ text, color }: any) {
  const colors: any = {
    blue: "bg-blue-100 text-blue-800",
    purple: "bg-purple-100 text-purple-800",
    green: "bg-green-100 text-green-800",
  };

  return (
    <span
      className={`px-3 py-1 text-xs rounded-full font-medium ${colors[color]}`}
    >
      {text}
    </span>
  );
}
