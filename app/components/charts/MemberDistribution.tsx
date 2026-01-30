"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Members", value: 320, color: "#EF4444" },
  { name: "Volunteers", value: 120, color: "#06B6D4" },
  { name: "Organizers", value: 45, color: "#3B82F6" },
  { name: "Admins", value: 15, color: "#FBBF24" },
];

const total = data.reduce((sum, item) => sum + item.value, 0);

export default function MemberDistribution() {
  return (
    <div className="bg-gradient-to-br from-blue-100/80 to-cyan-100/80 rounded-xl border border-blue-200/60 shadow-sm p-6 h-full">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-slate-900">
          Member Distribution
        </h3>
        <p className="text-sm text-slate-600">
          Breakdown of members by role
        </p>
      </div>

      {/* Content */}
      <div className="flex flex-col lg:flex-row items-center gap-8">
        {/* Chart */}
        <div className="w-full lg:w-1/2 h-[260px] relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={105}
                paddingAngle={3}
                dataKey="value"
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}`} />
            </PieChart>
          </ResponsiveContainer>

          {/* Center Total */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <p className="text-3xl font-bold text-slate-900">{total}</p>
            <p className="text-sm text-slate-600">Total Members</p>
          </div>
        </div>

        {/* Legend */}
        <div className="w-full lg:w-1/2 space-y-4">
          {data.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between p-4 rounded-lg border border-blue-200/60 hover:bg-blue-100/60 transition"
            >
              <div className="flex items-center gap-3">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm font-medium text-slate-700">
                  {item.name}
                </span>
              </div>
              <span className="text-sm font-semibold text-slate-900">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
