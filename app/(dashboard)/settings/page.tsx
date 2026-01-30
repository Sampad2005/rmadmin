"use client";

import Sidebar from "@/app/components/shared/Sidebar";
import Header from "@/app/components/shared/Header";
import { Bell, Lock, User, Palette } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="flex h-screen bg-gradient-to-br from-cyan-100 via-blue-100 to-purple-100 overflow-hidden">
      <div className="shrink-0">
        <Sidebar />
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-4xl mx-auto space-y-8">

            <div>
              <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
              <p className="text-sm text-slate-700">
                Manage your account preferences and security
              </p>
            </div>

            <div className="space-y-4">
              <SettingItem icon={<User />} title="Profile Settings" />
              <SettingItem icon={<Lock />} title="Security & Password" />
              <SettingItem icon={<Bell />} title="Notifications" />
              <SettingItem icon={<Palette />} title="Appearance" />
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}

function SettingItem({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div className="bg-white/90 border border-slate-200 rounded-2xl shadow-md p-5 flex items-center gap-4 hover:shadow-lg transition cursor-pointer">
      <div className="p-3 rounded-xl bg-cyan-100 text-cyan-700">
        {icon}
      </div>
      <p className="font-medium text-slate-900">{title}</p>
    </div>
  );
}
