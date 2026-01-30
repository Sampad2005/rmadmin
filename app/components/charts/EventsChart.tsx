"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jul", events: 500, attendees: 400 },
  { month: "Aug", events: 600, attendees: 500 },
  { month: "Sep", events: 700, attendees: 600 },
  { month: "Oct", events: 800, attendees: 700 },
  { month: "Nov", events: 900, attendees: 850 },
  { month: "Dec", events: 1100, attendees: 1000 },
  { month: "Jan", events: 1400, attendees: 1200 },
];

export default function EventsChart() {
  return (
    <div className="bg-gradient-to-br from-purple-100/80 to-indigo-100/80 rounded-xl shadow-sm p-6 border border-indigo-200/60">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-slate-900">
          Events & Attendees
        </h3>
        <span className="text-slate-600 text-sm bg-indigo-200/60 px-3 py-1 rounded">
          Last 7 months
        </span>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#CBD5F5" />
          <XAxis dataKey="month" stroke="#64748B" />
          <YAxis stroke="#64748B" />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1E293B",
              border: "none",
              borderRadius: "8px",
              color: "#FFF",
            }}
          />
          <Legend />
          <Line type="monotone" dataKey="events" stroke="#06B6D4" strokeWidth={3} dot={false} />
          <Line type="monotone" dataKey="attendees" stroke="#3B82F6" strokeWidth={3} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
