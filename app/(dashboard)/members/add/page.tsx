"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/app/components/shared/Sidebar";
import Header from "@/app/components/shared/Header";
import { ArrowLeft, UserPlus, Camera, Mail, Phone, User, Building, BadgeCheck } from "lucide-react";

export default function AddStaffPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    department: "",
    status: "Active",
  });

  const [photo, setPhoto] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("New Staff:", form, photo);
    // Add your submission logic here
    router.push("/members");
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-cyan-100 via-blue-100 to-purple-100">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-4xl mx-auto space-y-8">

            {/* ===== ENHANCED HEADER ===== */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => router.back()}
                  className="p-3 rounded-xl bg-white shadow-lg hover:bg-slate-50 
                  transition-all duration-200 hover:shadow-md hover:-translate-x-1"
                >
                  <ArrowLeft size={20} className="text-slate-700" />
                </button>
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
                    Add New Staff Member
                  </h1>
                  <p className="text-sm text-slate-700 mt-1">
                    Create and manage hospital staff profiles with detailed information
                  </p>
                </div>
              </div>
              <div className="hidden md:flex items-center gap-2 px-4 py-2 
              bg-gradient-to-r from-teal-500/10 to-cyan-500/10 
              rounded-xl border border-teal-200">
                <BadgeCheck size={18} className="text-teal-600" />
                <span className="text-sm font-medium text-teal-800">Secure Form</span>
              </div>
            </div>

            {/* ===== ENHANCED FORM CARD ===== */}
            <form
              onSubmit={handleSubmit}
              className="bg-white/95 backdrop-blur-sm
              border border-slate-300/50 rounded-2xl
              shadow-xl p-8 space-y-10"
            >

              {/* ===== ENHANCED PROFILE PHOTO SECTION ===== */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-6 bg-gradient-to-b from-cyan-500 to-teal-500 rounded-full"></div>
                  <h2 className="text-lg font-semibold text-slate-900">
                    Profile Photo
                  </h2>
                </div>
                <p className="text-sm text-slate-600 mb-6">
                  Upload a professional headshot for staff identification
                </p>

                <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
                  <div className="relative">
                    <div className="w-32 h-32 rounded-full border-3 border-slate-200
                    flex items-center justify-center
                    bg-gradient-to-br from-slate-50 to-slate-100 overflow-hidden
                    shadow-inner">
                      {photo ? (
                        <img
                          src={photo}
                          alt="Profile Preview"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex flex-col items-center">
                          <Camera size={32} className="text-slate-400 mb-2" />
                          <span className="text-xs text-slate-500">No photo</span>
                        </div>
                      )}
                    </div>
                    {photo && (
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 
                      bg-green-500 rounded-full flex items-center justify-center
                      border-2 border-white shadow">
                        <BadgeCheck size={14} className="text-white" />
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <label className="cursor-pointer inline-block">
                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={handlePhotoChange}
                      />
                      <span className="px-5 py-3 rounded-xl
                      border border-slate-300 bg-white
                      text-sm font-medium text-slate-700
                      hover:bg-slate-50 hover:border-slate-400 
                      transition-all duration-200 flex items-center gap-2 shadow">
                        <Camera size={16} />
                        {photo ? "Change Photo" : "Upload Photo"}
                      </span>
                    </label>
                    <p className="text-xs text-slate-500 max-w-sm">
                      Recommended: Square image, at least 400×400 pixels, JPG or PNG format.
                      Maximum file size 5MB.
                    </p>
                  </div>
                </div>
              </div>

              {/* ===== ENHANCED STAFF DETAILS ===== */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-6 bg-gradient-to-b from-cyan-500 to-teal-500 rounded-full"></div>
                  <h2 className="text-lg font-semibold text-slate-900">
                    Staff Details
                  </h2>
                </div>
                <p className="text-sm text-slate-600 mb-6">
                  Fill in all required information for the new staff member
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Input 
                    label="Full Name" 
                    name="name" 
                    icon={<User size={18} />}
                    placeholder="Enter full name"
                    onChange={handleChange} 
                  />
                  <Input 
                    label="Email Address" 
                    name="email" 
                    type="email" 
                    icon={<Mail size={18} />}
                    placeholder="staff@hospital.com"
                    onChange={handleChange} 
                  />
                  <Input 
                    label="Phone Number" 
                    name="phone" 
                    icon={<Phone size={18} />}
                    placeholder="+1 (555) 000-0000"
                    onChange={handleChange} 
                  />

                  <Select label="Role" name="role" icon={<User size={18} />} onChange={handleChange}>
                    <option value="" className="text-slate-400">Select Role</option>
                    <option className="text-slate-800">Doctor</option>
                    <option className="text-slate-800">Nurse</option>
                    <option className="text-slate-800">Lab Technician</option>
                    <option className="text-slate-800">Pharmacist</option>
                    <option className="text-slate-800">Receptionist</option>
                    <option className="text-slate-800">Admin</option>
                  </Select>

                  <Input 
                    label="Department" 
                    name="department" 
                    icon={<Building size={18} />}
                    placeholder="e.g., Cardiology, Pediatrics"
                    onChange={handleChange} 
                  />

                  <Select label="Status" name="status" icon={<BadgeCheck size={18} />} onChange={handleChange}>
                    <option className="text-green-700 font-medium">Active</option>
                    <option className="text-amber-700 font-medium">Inactive</option>
                    <option className="text-slate-700 font-medium">On Leave</option>
                  </Select>
                </div>
              </div>

              {/* ===== ENHANCED ACTIONS ===== */}
              <div className="pt-8 border-t border-slate-200">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                  <div className="text-sm text-slate-600">
                    <span className="font-medium">Note:</span> All fields are required unless marked optional.
                  </div>
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => router.back()}
                      className="px-8 py-3 rounded-xl border border-slate-300 
                      text-slate-700 font-medium hover:bg-slate-50 
                      hover:border-slate-400 transition-all duration-200 
                      shadow hover:shadow-md"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-8 py-3 rounded-xl
                      bg-gradient-to-r from-teal-600 to-cyan-600
                      text-white font-semibold flex items-center gap-3
                      shadow-lg hover:shadow-xl hover:from-teal-700 
                      hover:to-cyan-700 transition-all duration-300
                      transform hover:-translate-y-0.5"
                    >
                      <UserPlus size={18} />
                      Add Staff Member
                    </button>
                  </div>
                </div>
              </div>
            </form>

          </div>
        </main>
      </div>
    </div>
  );
}

/* ===== ENHANCED REUSABLE INPUTS ===== */

function Input({ label, icon, ...props }: any) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-slate-800 flex items-center gap-2">
        {icon}
        {label}
        <span className="text-red-500 ml-1">*</span>
      </label>
      <div className="relative">
        <input
          {...props}
          required
          className="w-full px-5 py-3.5 rounded-xl
          border border-slate-300 bg-white
          text-slate-900 text-sm outline-none transition-all
          focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500
          placeholder:text-slate-400 shadow-sm"
        />
      </div>
    </div>
  );
}

function Select({ label, icon, children, ...props }: any) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-slate-800 flex items-center gap-2">
        {icon}
        {label}
        <span className="text-red-500 ml-1">*</span>
      </label>
      <div className="relative">
        <select
          {...props}
          required
          className="w-full px-5 py-3.5 rounded-xl
          border border-slate-300 bg-white
          text-slate-900 text-sm outline-none transition-all
          focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500
          appearance-none shadow-sm"
        >
          {children}
        </select>
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
          <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  );
}