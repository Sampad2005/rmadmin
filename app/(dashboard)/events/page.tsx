"use client";

import { useState } from "react";
import Sidebar from "@/app/components/shared/Sidebar";
import Header from "@/app/components/shared/Header";
import {
  Search,
  CalendarDays,
  MoreVertical,
  CheckCircle,
  XCircle,
  MinusCircle,
  Users,
  UserCheck,
  UserX,
} from "lucide-react";

/* ================= TYPES ================= */

type AttendanceStatus = "Present" | "Absent" | "Half Day";

type Employee = {
  id: number;
  name: string;
  role: string;
  department: string;
  status: AttendanceStatus;
};

/* ================= MOCK DATA ================= */

const initialEmployees: Employee[] = [
  { id: 1, name: "Dr. John Doe", role: "Doctor", department: "Cardiology", status: "Present" },
  { id: 2, name: "Emily Davis", role: "Nurse", department: "Emergency", status: "Absent" },
  { id: 3, name: "Michael Chen", role: "Lab Technician", department: "Laboratory", status: "Present" },
  { id: 4, name: "Lisa Brown", role: "Receptionist", department: "Front Desk", status: "Half Day" },
  { id: 5, name: "James Wilson", role: "Pharmacist", department: "Pharmacy", status: "Present" },
];

/* ================= PAGE ================= */

export default function AttendancePage() {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [search, setSearch] = useState("");
  const [openEdit, setOpenEdit] = useState<number | null>(null);

  const markAttendance = (id: number, status: AttendanceStatus) => {
    setEmployees((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status } : e))
    );
    setOpenEdit(null);
  };

  const presentCount = employees.filter(e => e.status === "Present").length;
  const absentCount = employees.filter(e => e.status === "Absent").length;
  const halfDayCount = employees.filter(e => e.status === "Half Day").length;

  return (
    <div className="flex h-screen bg-gradient-to-br from-cyan-200 via-blue-200 to-purple-200">

      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-7xl mx-auto space-y-8">

            {/* HEADER */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  Attendance Management
                </h1>
                <p className="text-sm text-slate-800">
                  Admin can mark daily attendance for all employees
                </p>
              </div>

              {/* DATE PICKER */}
              <button className="flex items-center gap-2 px-3 py-2
                bg-white/90 text-slate-900 rounded-xl
                border border-slate-300 shadow-sm">
                <CalendarDays size={18} />
                {new Date().toDateString()}
              </button>
            </div>

            {/* SUMMARY */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <SummaryCard title="Present" value={presentCount} icon={<UserCheck size={22} />} color="green" />
              <SummaryCard title="Absent" value={absentCount} icon={<UserX size={22} />} color="red" />
              <SummaryCard title="Half Day" value={halfDayCount} icon={<Users size={22} />} color="amber" />
            </div>

            {/* SEARCH */}
            <div className="flex justify-end">
              <div className="relative w-64">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search employee..."
                  className="w-full pl-9 pr-3 py-2 rounded-lg
                  bg-white text-slate-900 border border-slate-300
                  focus:ring-2 focus:ring-teal-500/40 outline-none"
                />
              </div>
            </div>

            {/* TABLE */}
            <div className="bg-white rounded-2xl border border-slate-300 shadow-md overflow-x-auto">
              <table className="w-full text-sm text-slate-900">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="px-4 py-3 text-left">Employee</th>
                    <th className="px-4 py-3 text-left">Role</th>
                    <th className="px-4 py-3 text-left">Department</th>
                    <th className="px-4 py-3 text-left">Status</th>
                    <th className="px-4 py-3 text-right">Edit</th>
                  </tr>
                </thead>

                <tbody>
                  {employees
                    .filter((e) =>
                      `${e.name} ${e.role} ${e.department}`
                        .toLowerCase()
                        .includes(search.toLowerCase())
                    )
                    .map((e) => (
                      <tr key={e.id} className="border-t hover:bg-slate-50">
                        <td className="px-4 py-3 font-medium">{e.name}</td>
                        <td className="px-4 py-3">{e.role}</td>
                        <td className="px-4 py-3">{e.department}</td>
                        <td className="px-4 py-3">
                          <StatusBadge status={e.status} />
                        </td>
                        <td className="px-4 py-3 text-right relative">
                          <button
                            onClick={() =>
                              setOpenEdit(openEdit === e.id ? null : e.id)
                            }
                            className="p-2 rounded-lg hover:bg-slate-200"
                          >
                            <MoreVertical size={16} />
                          </button>

                          {openEdit === e.id && (
                            <div className="absolute right-0 mt-2 w-36
                              bg-white border border-slate-200
                              rounded-xl shadow-lg z-50">
                              <DropdownItem
                                icon={<CheckCircle size={14} />}
                                text="Present"
                                onClick={() => markAttendance(e.id, "Present")}
                              />
                              <DropdownItem
                                icon={<MinusCircle size={14} />}
                                text="Half Day"
                                onClick={() => markAttendance(e.id, "Half Day")}
                              />
                              <DropdownItem
                                icon={<XCircle size={14} />}
                                text="Absent"
                                onClick={() => markAttendance(e.id, "Absent")}
                                danger
                              />
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}

/* ================= COMPONENTS ================= */

function SummaryCard({ title, value, icon, color }: any) {
  const colors: any = {
    green: "bg-green-100 text-green-700",
    red: "bg-red-100 text-red-700",
    amber: "bg-amber-100 text-amber-700",
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow flex items-center gap-4">
      <div className={`p-3 rounded-xl ${colors[color]}`}>{icon}</div>
      <div>
        <p className="text-sm text-slate-700">{title}</p>
        <p className="text-3xl font-bold text-slate-900">{value}</p>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: AttendanceStatus }) {
  const styles = {
    Present: "bg-green-100 text-green-800",
    Absent: "bg-red-100 text-red-800",
    "Half Day": "bg-amber-100 text-amber-800",
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
      {status}
    </span>
  );
}

function DropdownItem({ icon, text, onClick, danger }: any) {
  return (
    <button
      onClick={onClick}
      className={`w-full px-4 py-2 flex items-center gap-2 text-sm
      ${danger ? "text-red-600 hover:bg-red-50" : "hover:bg-slate-100"}`}
    >
      {icon} {text}
    </button>
  );
}
