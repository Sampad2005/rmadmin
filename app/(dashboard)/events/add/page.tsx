"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/app/components/shared/Sidebar";
import Header from "@/app/components/shared/Header";
import { ImagePlus } from "lucide-react";

export default function AddEventPage() {
  const router = useRouter();

  const [event, setEvent] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    startDate: "",
    startTime: "",
    maxAttendees: "",
    deadlineDate: "",
    deadlineTime: "",
    tags: "",
  });

  return (
    <div className="flex h-screen bg-gradient-to-br from-cyan-200 via-blue-200 to-purple-200">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-6 md:p-10">
          <div className="max-w-4xl mx-auto space-y-6">

            {/* PAGE HEADER */}
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Create New Event
              </h1>
              <p className="text-sm text-slate-700">
                Add event details using the form below
              </p>
            </div>

            {/* GLASS CARD */}
            <div className="relative">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 opacity-25 blur-xl" />
              <div className="relative bg-white/30 backdrop-blur-xl border border-white/40 rounded-3xl shadow-xl p-6 md:p-8 space-y-10">

                {/* BASIC INFO */}
                <section className="space-y-5">
                  <h2 className="section-title">Basic Information</h2>

                  <div>
                    <label className="form-label">Event Title *</label>
                    <input
                      className="form-input"
                      placeholder="Annual Tech Conference 2026"
                      value={event.title}
                      onChange={(e) =>
                        setEvent({ ...event, title: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <label className="form-label">Description *</label>
                    <textarea
                      className="form-input h-32 resize-none"
                      placeholder="Describe your event..."
                      value={event.description}
                      onChange={(e) =>
                        setEvent({ ...event, description: e.target.value })
                      }
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="form-label">Category</label>
                      <select
                        className="form-input"
                        value={event.category}
                        onChange={(e) =>
                          setEvent({ ...event, category: e.target.value })
                        }
                      >
                        <option value="">Select category</option>
                        <option>Conference</option>
                        <option>Workshop</option>
                        <option>Meetup</option>
                        <option>Webinar</option>
                      </select>
                    </div>

                    <div>
                      <label className="form-label">Location</label>
                      <input
                        className="form-input"
                        placeholder="Convention Center, Mumbai"
                        value={event.location}
                        onChange={(e) =>
                          setEvent({ ...event, location: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </section>

                {/* SCHEDULE */}
                <section className="space-y-5">
                  <h2 className="section-title">Schedule</h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="date"
                      className="form-input"
                      onChange={(e) =>
                        setEvent({ ...event, startDate: e.target.value })
                      }
                    />
                    <input
                      type="time"
                      className="form-input"
                      onChange={(e) =>
                        setEvent({ ...event, startTime: e.target.value })
                      }
                    />
                  </div>
                </section>

                {/* REGISTRATION */}
                <section className="space-y-5">
                  <h2 className="section-title">Registration Settings</h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      className="form-input"
                      placeholder="Max attendees (optional)"
                      onChange={(e) =>
                        setEvent({ ...event, maxAttendees: e.target.value })
                      }
                    />

                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="date"
                        className="form-input"
                        onChange={(e) =>
                          setEvent({ ...event, deadlineDate: e.target.value })
                        }
                      />
                      <input
                        type="time"
                        className="form-input"
                        onChange={(e) =>
                          setEvent({ ...event, deadlineTime: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </section>

                {/* TAGS */}
                <section>
                  <label className="form-label">Tags</label>
                  <input
                    className="form-input"
                    placeholder="tech, networking, free"
                    onChange={(e) =>
                      setEvent({ ...event, tags: e.target.value })
                    }
                  />
                </section>

                {/* FILE UPLOAD */}
                <section>
                  <label className="form-label">Event Poster</label>
                  <div className="upload-box">
                    <ImagePlus size={28} className="text-slate-600" />
                    <p className="text-sm font-medium text-slate-700">
                      Upload poster image
                    </p>
                    <p className="text-xs text-slate-500">
                      JPG, PNG, WEBP • Max 5MB
                    </p>
                  </div>
                </section>

                {/* ACTIONS */}
                <div className="flex justify-end gap-3 pt-6 border-t border-white/40">
                  <button
                    onClick={() => router.back()}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button className="btn-primary">
                    Create Event
                  </button>
                </div>

              </div>
            </div>
          </div>
        </main>
      </div>

      {/* STYLES */}
      <style jsx global>{`
        .form-input {
          width: 100%;
          padding: 0.75rem 1rem;
          border-radius: 0.75rem;
          background: rgba(255, 255, 255, 0.55);
          border: 1px solid rgba(255, 255, 255, 0.5);
          color: #0f172a;
          font-size: 0.875rem;
        }
        .form-input::placeholder {
          color: #64748b;
        }
        .form-input:focus {
          outline: none;
          border-color: #22d3ee;
          box-shadow: 0 0 0 2px rgba(34, 211, 238, 0.35);
        }
        .form-label {
          font-size: 0.875rem;
          font-weight: 600;
          color: #0f172a;
          margin-bottom: 0.25rem;
          display: block;
        }
        .section-title {
          font-size: 1rem;
          font-weight: 600;
          color: #0f172a;
        }
        .upload-box {
          border: 2px dashed rgba(255, 255, 255, 0.6);
          border-radius: 1rem;
          padding: 1.5rem;
          text-align: center;
          background: rgba(255, 255, 255, 0.35);
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .upload-box:hover {
          background: rgba(255, 255, 255, 0.5);
        }
        .btn-primary {
          padding: 0.6rem 1.25rem;
          border-radius: 0.75rem;
          background: linear-gradient(to right, #14b8a6, #06b6d4);
          color: white;
          font-weight: 600;
        }
        .btn-secondary {
          padding: 0.6rem 1.25rem;
          border-radius: 0.75rem;
          background: rgba(255, 255, 255, 0.6);
          color: #0f172a;
          border: 1px solid rgba(255, 255, 255, 0.6);
        }
      `}</style>
    </div>
  );
}
