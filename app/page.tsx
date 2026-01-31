"use client";

import { useRouter } from "next/navigation";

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
  FileText,
  Download,
} from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();

  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-100 via-cyan-50 to-purple-100">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-auto">
          <div className="p-6 md:p-8">
            <div className="max-w-[1600px] mx-auto space-y-8">

              {/* ================= STATS ================= */}
              <section>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  <MetricCard
                    title="Total Staff"
                    value="208"
                    icon={<Users size={20} />}
                    bgColor="bg-teal-500"
                  />
                  <MetricCard
                    title="Present Today"
                    value="176"
                    icon={<Calendar size={20} />}
                    bgColor="bg-purple-500"
                  />
                  <MetricCard
                    title="Departments"
                    value="12"
                    icon={<Zap size={20} />}
                    bgColor="bg-purple-500"
                  />
                  <MetricCard
                    title="Medicines in Stock"
                    value="100"
                    icon={<TrendingUp size={20} />}
                    bgColor="bg-teal-500"
                  />
                </div>
              </section>

              {/* ================= CHARTS ================= */}
              <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-cyan-100/70 border border-cyan-200 rounded-lg shadow-sm">
                  <MemberDistribution />
                </div>
                <div className="bg-purple-100/70 border border-purple-200 rounded-lg shadow-sm">
                  <EventsChart />
                </div>
              </section>

              {/* ================= QUICK ACTIONS ================= */}
              <section>
                <h2 className="text-base font-semibold text-slate-800 mb-4">
                  Quick Actions
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                  <button
                    onClick={() => router.push("/members/add")}
                    className="bg-teal-500 text-white rounded-lg flex items-center gap-3 px-4 py-3 text-sm font-medium hover:opacity-90 transition"
                  >
                    <UserPlus size={18} />
                    Add Staff
                  </button>

                  <button
                    onClick={() => router.push("/attendances")}
                    className="bg-cyan-500 text-white rounded-lg flex items-center gap-3 px-4 py-3 text-sm font-medium hover:opacity-90 transition"
                  >
                    <Calendar size={18} />
                    Mark Attendance
                  </button>

                  <button
                    onClick={() => router.push("/roles")}
                    className="bg-indigo-500 text-white rounded-lg flex items-center gap-3 px-4 py-3 text-sm font-medium hover:opacity-90 transition"
                  >
                    <ShieldCheck size={18} />
                    Manage Roles
                  </button>

                  <button
                    onClick={() => router.push("/medicine/add")}
                    className="bg-purple-500 text-white rounded-lg flex items-center gap-3 px-4 py-3 text-sm font-medium hover:opacity-90 transition"
                  >
                    <PlusCircle size={18} />
                    Add Medicine
                  </button>

                  <button
                    onClick={() => router.push("/lab/reports")}
                    className="bg-orange-500 text-white rounded-lg flex items-center gap-3 px-4 py-3 text-sm font-medium hover:opacity-90 transition"
                  >
                    <FileText size={18} />
                    Lab Test Report
                  </button>

                  <button
                    onClick={() => router.push("/reports/export")}
                    className="bg-slate-600 text-white rounded-lg flex items-center gap-3 px-4 py-3 text-sm font-medium hover:opacity-90 transition"
                  >
                    <Download size={18} />
                    Export Record
                  </button>
                </div>
              </section>

              {/* ================= STAFF LIST ================= */}

              {/* Lists */}
              <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                {/* Recent Staff */}
                <div className="xl:col-span-2 bg-blue-100/70 rounded-lg border border-blue-200 shadow-sm">
                  <div className="flex items-center justify-between px-6 py-4 border-b border-blue-200">
                    <h3 className="text-sm font-semibold text-slate-800">
                      Recently Added Staff
                    </h3>
                    <button className="text-sm text-teal-700 hover:underline font-medium">
                      View All
                    </button>
                  </div>

                  <div className="divide-y divide-blue-200">
                    {[
                      { i: "SJ", n: "Sarah Johnson", e: "sarah@example.com", r: "Nurse" },
                      { i: "MC", n: "Mike Chen", e: "mike@example.com", r: "Lab Technician" },
                      { i: "ED", n: "Emily Davis", e: "emily@example.com", r: "Doctor" },
                      { i: "JW", n: "James Wilson", e: "james@example.com", r: "Pharmacist" },
                      { i: "LB", n: "Lisa Brown", e: "lisa@example.com", r: "Receptionist" },
                    ].map((m, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between px-6 py-4 hover:bg-blue-200/40"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-9 h-9 rounded-full bg-blue-300 flex items-center justify-center text-sm font-semibold text-slate-800">
                            {m.i}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-900">{m.n}</p>
                            <p className="text-xs text-slate-600">{m.e}</p>
                          </div>
                        </div>
                        <span className="text-xs px-2.5 py-1 rounded-md bg-blue-200 text-slate-800 font-medium">
                          {m.r}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Top Medicines / Lab Tests */}
                <div className="bg-purple-100/70 rounded-lg border border-purple-200 shadow-sm">
                  <div className="px-6 py-4 border-b border-purple-200">
                    <h3 className="text-sm font-semibold text-slate-800">
                      Top Medicines / Lab Tests
                    </h3>
                  </div>

                  <div className="px-6 py-4 space-y-3">
                    {[
                      ["Paracetamol", 856],
                      ["Blood Test", 720],
                      ["X-Ray", 580],
                      ["Antibiotics", 445],
                      ["MRI Scan", 380],
                      ["Vitamin Supplements", 320],
                      ["CT Scan", 285],
                      ["Diabetes Test", 210],
                    ].map(([name, count], idx) => (
                      <div key={idx} className="flex items-center justify-between text-sm">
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
          </div>
        </main>
      </div>
    </div>
  );
}















