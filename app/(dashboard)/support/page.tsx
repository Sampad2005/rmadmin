"use client";

import Sidebar from "@/app/components/shared/Sidebar";
import Header from "@/app/components/shared/Header";
import { Mail, MessageCircle, HelpCircle } from "lucide-react";

export default function SupportPage() {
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
              <h1 className="text-2xl font-bold text-slate-900">Support</h1>
              <p className="text-sm text-slate-700">
                Get help, contact support or explore FAQs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <SupportCard
                title="Help Center"
                description="Browse documentation and FAQs"
                icon={<HelpCircle />}
              />
              <SupportCard
                title="Live Chat"
                description="Chat with our support team"
                icon={<MessageCircle />}
              />
              <SupportCard
                title="Email Support"
                description="support@yourapp.com"
                icon={<Mail />}
              />
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}

function SupportCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-white/90 border border-slate-200 rounded-2xl shadow-md p-6 text-center space-y-3 hover:shadow-lg transition">
      <div className="mx-auto w-12 h-12 rounded-xl bg-cyan-100 text-cyan-700 flex items-center justify-center">
        {icon}
      </div>
      <h3 className="font-semibold text-slate-900">{title}</h3>
      <p className="text-sm text-slate-600">{description}</p>
    </div>
  );
}
