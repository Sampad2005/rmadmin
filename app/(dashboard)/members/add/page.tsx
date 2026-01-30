"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/app/components/shared/Sidebar";
import Header from "@/app/components/shared/Header";
import { ArrowLeft, UserPlus } from "lucide-react";

export default function AddMemberPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    department: "",
    status: "Active",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("New Member:", form);
    router.push("/dashboard/members");
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-cyan-100 via-blue-100 to-purple-100">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-3xl mx-auto space-y-6">

            {/* Header */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.back()}
                className="p-2 rounded-xl bg-white shadow hover:bg-slate-100"
              >
                <ArrowLeft size={18} />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  Add New Member
                </h1>
                <p className="text-sm text-slate-700">
                  Create a new team member profile
                </p>
              </div>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="bg-white/90 border border-slate-200
              rounded-2xl shadow-md p-6 grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              <Input label="Full Name" name="name" onChange={handleChange} />
              <Input label="Email" name="email" type="email" onChange={handleChange} />
              <Input label="Phone" name="phone" onChange={handleChange} />

              <Select label="Role" name="role" onChange={handleChange}>
                <option value="">Select Role</option>
                <option>Admin</option>
                <option>Organizer</option>
                <option>Coordinator</option>
                <option>Volunteer</option>
              </Select>

              <Input
                label="Department"
                name="department"
                onChange={handleChange}
              />

              <Select label="Status" name="status" onChange={handleChange}>
                <option>Active</option>
                <option>Inactive</option>
              </Select>

              {/* Actions */}
              <div className="md:col-span-2 flex justify-end gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => router.back()}
                  className="px-6 py-2 rounded-xl border"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl
                  bg-gradient-to-r from-teal-500 to-cyan-500
                  text-white font-semibold flex items-center gap-2"
                >
                  <UserPlus size={16} />
                  Add Member
                </button>
              </div>
            </form>

          </div>
        </main>
      </div>
    </div>
  );
}

/* ===== Reusable Inputs ===== */
function Input({ label, ...props }: any) {
  return (
    <div>
      <label className="text-sm font-medium text-slate-700">{label}</label>
      <input
        {...props}
        required
        className="mt-2 w-full p-3 rounded-xl border
        border-slate-300 outline-none
        focus:ring-2 focus:ring-cyan-400"
      />
    </div>
  );
}

function Select({ label, children, ...props }: any) {
  return (
    <div>
      <label className="text-sm font-medium text-slate-700">{label}</label>
      <select
        {...props}
        required
        className="mt-2 w-full p-3 rounded-xl border
        border-slate-300 outline-none
        focus:ring-2 focus:ring-cyan-400"
      >
        {children}
      </select>
    </div>
  );
}
