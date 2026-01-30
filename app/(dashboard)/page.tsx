"use client";

import Sidebar from "@/app/components/shared/Sidebar";
import Header from "@/app/components/shared/Header";
import MetricCard from "@/app/components/cards/MetricCard";
import MemberDistribution from "@/app/components/charts/MemberDistribution";
import EventsChart from "@/app/components/charts/EventsChart";

import {
  Calendar,
  Users,
  TrendingUp,
  Zap,
  PlusCircle,
  UserPlus,
  ShieldCheck,
  Mail,
  FileText,
  Download,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-gradient-to-br from-cyan-100 via-blue-100 to-purple-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-[1600px] mx-auto space-y-10">

            {/* Page Title */}
            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                Dashboard
              </h1>
            </div>

            {/* Metrics */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricCard
                title="Next game"
                value="11 Nov, 2020"
                icon={<Calendar size={22} />}
                bgColor="bg-cyan-500"
              />
              <MetricCard
                title="Games statistic"
                value="8"
                icon={<Users size={22} />}
                bgColor="bg-teal-500"
              />
              <MetricCard
                title="Possession"
                value="65%"
                icon={<Zap size={22} />}
                bgColor="bg-purple-500"
              />
              <MetricCard
                title="Overall price"
                value="$690.2m"
                icon={<TrendingUp size={22} />}
                bgColor="bg-indigo-500"
              />
            </section>

            {/* Charts */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2
                              bg-gradient-to-br from-cyan-100/80 to-blue-100/80
                              backdrop-blur-md
                              rounded-2xl p-6
                              shadow-md border border-white/30">
                <MemberDistribution />
              </div>

              <div className="bg-gradient-to-br from-purple-100/80 to-indigo-100/80
                              backdrop-blur-md
                              rounded-2xl p-6
                              shadow-md border border-white/30">
                <EventsChart />
              </div>
            </section>

            {/* Quick Actions */}
            <section>
              <h2 className="text-lg font-semibold text-slate-800 mb-4">
                Quick Actions
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                  { label: "Create Event", icon: PlusCircle, bg: "from-teal-200 to-emerald-200" },
                  { label: "Add Member", icon: UserPlus, bg: "from-blue-200 to-cyan-200" },
                  { label: "Manage Roles", icon: ShieldCheck, bg: "from-indigo-200 to-purple-200" },
                  { label: "Send Invite", icon: Mail, bg: "from-purple-200 to-pink-200" },
                  { label: "Generate Report", icon: FileText, bg: "from-orange-200 to-amber-200" },
                  { label: "Export Data", icon: Download, bg: "from-slate-300 to-slate-400" },
                ].map((action, index) => (
                  <button
                    key={index}
                    className={`
                      bg-gradient-to-br ${action.bg}
                      rounded-xl
                      flex items-center gap-3 px-4 py-3
                      text-sm font-semibold text-slate-800
                      shadow-md hover:shadow-lg
                      transition-all duration-200
                      hover:-translate-y-0.5 active:scale-95
                    `}
                  >
                    <action.icon size={18} />
                    {action.label}
                  </button>
                ))}
              </div>
            </section>

            {/* Lists */}
            <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">

              {/* Recent Members */}
              <div className="xl:col-span-2
                              bg-gradient-to-br from-blue-100/80 to-cyan-100/80
                              backdrop-blur-md
                              rounded-2xl shadow-md
                              border border-white/30">
                <div className="flex items-center justify-between px-6 py-4 border-b border-white/30">
                  <h3 className="text-sm font-semibold text-slate-800">
                    Recent Members
                  </h3>
                  <button className="text-sm text-cyan-700 hover:underline font-medium">
                    View All
                  </button>
                </div>

                <div className="divide-y divide-white/30">
                  {[
                    { i: "SJ", n: "Sarah Johnson", e: "sarah@example.com", r: "Organizer" },
                    { i: "MC", n: "Mike Chen", e: "mike@example.com", r: "Volunteer" },
                    { i: "ED", n: "Emily Davis", e: "emily@example.com", r: "Admin" },
                    { i: "JW", n: "James Wilson", e: "james@example.com", r: "Member" },
                    { i: "LB", n: "Lisa Brown", e: "lisa@example.com", r: "Volunteer" },
                  ].map((m, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between px-6 py-4 hover:bg-blue-100/50"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-9 h-9 rounded-full bg-slate-300 flex items-center justify-center text-sm font-semibold text-slate-700">
                          {m.i}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-900">{m.n}</p>
                          <p className="text-xs text-slate-600">{m.e}</p>
                        </div>
                      </div>
                      <span className="text-xs px-3 py-1 rounded-full bg-slate-300 text-slate-800 font-medium">
                        {m.r}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Events */}
              <div className="bg-gradient-to-br from-purple-100/80 to-indigo-100/80
                              backdrop-blur-md
                              rounded-2xl shadow-md
                              border border-white/30">
                <div className="px-6 py-4 border-b border-white/30">
                  <h3 className="text-sm font-semibold text-slate-800">
                    Top Events
                  </h3>
                </div>

                <div className="px-6 py-4 space-y-3">
                  {[
                    ["Tech Summit 2026", 856],
                    ["Annual Gala Night", 720],
                    ["Startup Pitch Day", 580],
                    ["Networking Mixer", 445],
                    ["Workshop Series", 380],
                  ].map(([name, count], idx) => (
                    <div key={idx} className="flex justify-between text-sm">
                      <span className="text-slate-700">
                        {idx + 1}. {name}
                      </span>
                      <span className="font-semibold text-slate-900">
                        {count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </section>

          </div>
        </main>
      </div>
    </div>
  );
}
