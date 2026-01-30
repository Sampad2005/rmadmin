"use client";

import Sidebar from "@/app/components/shared/Sidebar";
import Header from "@/app/components/shared/Header";
import { BarChart3, Users, Calendar, TrendingUp } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-gradient-to-br from-cyan-100 via-blue-100 to-purple-100">

      {/* Sidebar (Desktop only) */}
      <div className="hidden lg:block shrink-0">
        <Sidebar />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="max-w-[1600px] mx-auto space-y-6">

            {/* Title */}
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                Analytics
              </h1>
              <p className="text-sm text-slate-700">
                Event performance and engagement insights
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <Stat title="Total Events" value="42" icon={<Calendar />} />
              <Stat title="Attendees" value="1,284" icon={<Users />} />
              <Stat title="Avg Attendance" value="78%" icon={<TrendingUp />} />
              <Stat title="Engagement" value="92%" icon={<BarChart3 />} />
            </div>

            {/* Placeholder */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 text-sm text-slate-600">
              Charts will appear here.
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}

function Stat({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-4 shadow-sm">
      <div className="p-2 rounded-lg bg-cyan-100 text-cyan-700">
        {icon}
      </div>
      <div>
        <p className="text-xs sm:text-sm text-slate-600">{title}</p>
        <p className="text-xl sm:text-2xl font-bold text-slate-900">{value}</p>
      </div>
    </div>
  );
}
