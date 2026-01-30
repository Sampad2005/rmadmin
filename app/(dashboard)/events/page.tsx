"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/app/components/shared/Sidebar";
import Header from "@/app/components/shared/Header";
import {
  MapPin,
  Users,
  MoreVertical,
  Eye,
  Pencil,
  Trash2,
  Search,
  PlusCircle,
  Filter,
} from "lucide-react";

/* ================= DATA ================= */
const initialEvents = [
  {
    title: "Annual Tech Conference 2026",
    type: "conference",
    date: "Mar 15, 2026",
    time: "9:00 AM",
    description:
      "Join us for the biggest tech conference of the year featuring industry leaders.",
    location: "Convention Center, Mumbai",
    attendees: "342 / 500",
    tags: ["tech", "networking"],
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df",
  },
  {
    title: "Design Workshop: UI/UX Mastery",
    type: "workshop",
    date: "Feb 20, 2026",
    time: "10:00 AM",
    description:
      "Hands-on workshop covering the latest design trends and prototyping tools.",
    location: "Design Hub, Bangalore",
    attendees: "48 / 50",
    tags: ["design", "uiux"],
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d",
  },
];

const filters = ["all", "conference", "workshop", "meetup"];

/* ================= PAGE ================= */
export default function EventsPage() {
  const router = useRouter();
  const [events] = useState(initialEvents);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* ================= FILTER ================= */
  const filteredEvents = events.filter((event) => {
    const text =
      `${event.title} ${event.description} ${event.location} ${event.tags.join(
        " "
      )}`.toLowerCase();

    return (
      text.includes(search.toLowerCase()) &&
      (activeFilter === "all" || event.type === activeFilter)
    );
  });

  return (
    <div className="flex h-screen bg-gradient-to-br from-cyan-100 via-blue-100 to-purple-100">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-[1600px] mx-auto space-y-6">

            {/* ================= HEADER ================= */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <h1 className="text-2xl font-bold text-slate-900">Events</h1>

              <div className="flex flex-col sm:flex-row gap-3">

                {/* ===== SEARCH (PRO STYLED) ===== */}
                <div className="relative w-80 group">
                  <div
                    className="absolute -inset-0.5 rounded-2xl 
                    bg-gradient-to-r from-teal-400 to-cyan-400 
                    opacity-25 blur 
                    group-focus-within:opacity-60 transition"
                  />
                  <div
                    className="relative flex items-center gap-2 
                    bg-white/70 backdrop-blur-xl 
                    border border-white/50 
                    rounded-2xl px-4 py-2.5 
                    shadow-sm"
                  >
                    <Search size={16} className="text-slate-400" />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search by title, location, tags..."
                      className="w-full bg-transparent outline-none 
                      text-sm text-slate-700 
                      placeholder:text-slate-400"
                    />
                  </div>
                </div>

                {/* ===== ADD EVENT ===== */}
                <button
                  onClick={() => router.push("/events/add")}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl
                  bg-gradient-to-r from-teal-500 to-cyan-500
                  text-white text-sm font-semibold shadow-md hover:opacity-90 transition"
                >
                  <PlusCircle size={16} />
                  Add Event
                </button>
              </div>
            </div>

            {/* ================= FILTERS ================= */}
            <div className="flex gap-2 items-center flex-wrap">
              <Filter size={16} className="text-slate-600" />
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition
                    ${
                      activeFilter === f
                        ? "bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow"
                        : "bg-white/60 border border-white/40 text-slate-700 hover:bg-white"
                    }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>

            {/* ================= EVENTS GRID ================= */}
            {filteredEvents.length === 0 ? (
              <p className="text-sm text-slate-600">No events found.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredEvents.map((event, index) => (
                  <div
                    key={index}
                    className="group bg-white/70 backdrop-blur-xl
                    border border-white/40 rounded-2xl
                    shadow hover:shadow-xl transition overflow-hidden"
                  >
                    {/* IMAGE */}
                    <div className="relative">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="h-48 w-full object-cover group-hover:scale-105 transition duration-300"
                      />

                      {/* MENU */}
                      <div className="absolute top-3 right-3" ref={menuRef}>
                        <button
                          onClick={() =>
                            setOpenMenu(openMenu === index ? null : index)
                          }
                          className="w-8 h-8 bg-black/40 rounded-full flex items-center justify-center"
                        >
                          <MoreVertical size={16} className="text-white" />
                        </button>

                        {openMenu === index && (
                          <div className="absolute right-0 mt-2 w-40
                        bg-white rounded-xl shadow-lg
                        border border-slate-200 overflow-hidden z-50">
                            <MenuBtn icon={<Eye size={14} />} text="View" />
                            <MenuBtn icon={<Pencil size={14} />} text="Edit" />
                            <MenuBtn
                              icon={<Trash2 size={14} />}
                              text="Delete"
                              danger
                            />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* CONTENT */}
                    <div className="p-5 space-y-3">
                      <div>
                        <h3 className="font-semibold text-lg text-slate-900">
                          {event.title}
                        </h3>
                        <p className="text-xs text-slate-600">
                          {event.date} • {event.time}
                        </p>
                      </div>

                      <p className="text-sm text-slate-700 line-clamp-2">
                        {event.description}
                      </p>

                      <div className="flex items-center gap-2 text-sm text-slate-700">
                        <MapPin size={14} /> {event.location}
                      </div>

                      <div className="flex items-center gap-2 text-sm text-slate-700">
                        <Users size={14} /> {event.attendees}
                      </div>

                      <div className="flex flex-wrap gap-2 pt-2">
                        {event.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-3 py-1 rounded-full
                            bg-blue-100 text-blue-700 font-medium"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        </main>
      </div>
    </div>
  );
}

/* ================= MENU BUTTON ================= */
function MenuBtn({
  icon,
  text,
  danger,
}: {
  icon: React.ReactNode;
  text: string;
  danger?: boolean;
}) {
  return (
    <button
      className={`w-full px-4 py-2 flex items-center gap-2 text-sm transition
      ${danger ? "text-red-600 hover:bg-red-100" : "hover:bg-blue-100"}`}
    >
      {icon} {text}
    </button>
  );
}
