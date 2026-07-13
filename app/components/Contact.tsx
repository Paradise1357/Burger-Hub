"use client";
import { useState } from "react";
import { useScrollReveal } from "./useScrollReveal";
import { Send, Loader2, Printer, Clock, CheckCircle, XCircle, Search, RotateCcw, CalendarDays, Users, Hash } from "lucide-react";
import { ReservationStatus } from "@/app/types";

const STATUS_CONFIG: Record<ReservationStatus, { icon: React.ReactNode; label: string; color: string; bg: string; border: string; desc: string }> = {
  pending: {
    icon: <Clock size={28} />, label: "Pending Confirmation", color: "text-yellow-400",
    bg: "bg-yellow-500/10", border: "border-yellow-500/30",
    desc: "Your reservation has been received. The restaurant will confirm it shortly.",
  },
  confirmed: {
    icon: <CheckCircle size={28} />, label: "Confirmed!", color: "text-green-400",
    bg: "bg-green-500/10", border: "border-green-500/30",
    desc: "Your table is confirmed. We look forward to seeing you!",
  },
  cancelled: {
    icon: <XCircle size={28} />, label: "Cancelled", color: "text-red-400",
    bg: "bg-red-500/10", border: "border-red-500/30",
    desc: "This reservation has been cancelled. Please contact us to rebook.",
  },
};

type ConfirmationData = {
  id: string; name: string; date: string; time: string;
  guests: string; status: ReservationStatus; createdAt: string;
};

function ConfirmationCard({ data, onPrint, onNew }: { data: ConfirmationData; onPrint: () => void; onNew: () => void }) {
  const cfg = STATUS_CONFIG[data.status];
  return (
    <div className="space-y-4">
      {/* Status banner */}
      <div className={`${cfg.bg} border ${cfg.border} rounded-2xl p-6 text-center`}>
        <div className={`${cfg.color} flex justify-center mb-3`}>{cfg.icon}</div>
        <h3 className={`text-xl font-bold ${cfg.color} mb-1`}>{cfg.label}</h3>
        <p className="text-gray-400 text-sm">{cfg.desc}</p>
      </div>

      {/* Printable receipt */}
      <div id="reservation-receipt" className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-5 pb-4 border-b border-gray-800">
          <div>
            <div className="text-lg font-extrabold" style={{ fontFamily: "'Playfair Display', serif" }}>
              <span className="text-white">The </span><span className="text-orange-500">Burger Hub</span>
            </div>
            <p className="text-gray-500 text-xs mt-0.5">123 Burger Street, Koramangala, Bengaluru</p>
          </div>
          <div className="text-right">
            <div className="text-gray-500 text-xs">Reservation Slip</div>
            <div className="text-orange-500 font-mono font-bold text-sm mt-0.5">{data.id}</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-5">
          {[
            { icon: <CalendarDays size={15} />, label: "Date", value: data.date },
            { icon: <Clock size={15} />, label: "Time", value: data.time },
            { icon: <Users size={15} />, label: "Guests", value: `${data.guests} ${parseInt(data.guests) === 1 ? "Guest" : "Guests"}` },
            { icon: <Hash size={15} />, label: "Status", value: data.status.charAt(0).toUpperCase() + data.status.slice(1) },
          ].map(({ icon, label, value }) => (
            <div key={label} className="bg-black rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-orange-500/70 mb-1">{icon}<span className="text-gray-500 text-xs">{label}</span></div>
              <div className="text-white font-semibold text-sm">{value}</div>
            </div>
          ))}
        </div>

        <div className="bg-black rounded-xl p-3 mb-5">
          <div className="text-gray-500 text-xs mb-1">Guest Name</div>
          <div className="text-white font-semibold">{data.name}</div>
        </div>

        <p className="text-gray-600 text-xs text-center">
          Booked on {new Date(data.createdAt).toLocaleString("en-IN")} · +91 98765 43210
        </p>
      </div>

      <div className="flex gap-3">
        <button onClick={onPrint} className="flex-1 flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold transition-all hover:scale-[1.02]">
          <Printer size={16} /> Save / Print
        </button>
        <button onClick={onNew} className="flex-1 flex items-center justify-center gap-2 border border-gray-700 hover:border-orange-500 text-gray-400 hover:text-orange-500 py-3 rounded-xl font-semibold transition-all">
          <RotateCcw size={16} /> New Booking
        </button>
      </div>
    </div>
  );
}

function CheckStatus() {
  const [id, setId] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ConfirmationData | null>(null);
  const [error, setError] = useState("");

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch(`/api/check-reservation?id=${id.trim().toUpperCase()}`);
      const text = await res.text();
      let data: Record<string, string> = {};
      try { data = JSON.parse(text); } catch { throw new Error("Server error. Please try again."); }
      if (!res.ok) throw new Error(data.error || "Reservation not found");
      setResult(data as unknown as ConfirmationData);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const cfg = result ? STATUS_CONFIG[result.status] : null;

  return (
    <div className="space-y-5">
      <form onSubmit={handleCheck} className="flex gap-3">
        <input
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="Enter Reservation ID (e.g. RES-1234567890)"
          className="flex-1 bg-gray-950 border border-gray-800 focus:border-orange-500 text-white placeholder-gray-600 rounded-xl px-4 py-3 outline-none transition-colors text-sm font-mono"
          required
        />
        <button type="submit" disabled={loading} className="bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white px-5 py-3 rounded-xl font-semibold transition-all flex items-center gap-2">
          {loading ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
          Check
        </button>
      </form>

      {error && <div className="bg-red-900/30 border border-red-500/40 text-red-400 text-sm px-4 py-3 rounded-xl">{error}</div>}

      {result && cfg && (
        <div className={`${cfg.bg} border ${cfg.border} rounded-2xl p-6`}>
          <div className={`flex items-center gap-3 mb-4 ${cfg.color}`}>
            {cfg.icon}
            <div>
              <div className="font-bold text-lg">{cfg.label}</div>
              <div className="text-gray-400 text-sm">{cfg.desc}</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Name", value: result.name },
              { label: "Reservation ID", value: result.id },
              { label: "Date", value: result.date },
              { label: "Time", value: result.time },
              { label: "Guests", value: result.guests },
              { label: "Booked On", value: new Date(result.createdAt).toLocaleDateString("en-IN") },
            ].map(({ label, value }) => (
              <div key={label} className="bg-black/40 rounded-xl p-3">
                <div className="text-gray-500 text-xs mb-0.5">{label}</div>
                <div className="text-white text-sm font-semibold font-mono">{value}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Contact() {
  const ref = useScrollReveal();
  const [tab, setTab] = useState<"book" | "check">("book");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState<ConfirmationData | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", date: "", time: "", guests: "2", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/reserve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const text = await res.text();
      let data: Record<string, string> = {};
      try { data = JSON.parse(text); } catch { throw new Error("Server error. Please try again."); }
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setConfirmation({
        id: data.id, name: form.name, date: form.date,
        time: form.time, guests: form.guests,
        status: "pending", createdAt: new Date().toISOString(),
      });
      setSubmitted(true);
      setForm({ name: "", email: "", phone: "", date: "", time: "", guests: "2", message: "" });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    const el = document.getElementById("reservation-receipt");
    if (!el) return;
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(`
      <html><head><title>Reservation — The Burger Hub</title>
      <style>
        body { font-family: sans-serif; background: #0a0a0a; color: #fff; padding: 32px; }
        * { box-sizing: border-box; }
      </style></head>
      <body>${el.innerHTML}</body></html>
    `);
    win.document.close();
    win.print();
  };

  const inputClass = "w-full bg-gray-950 border border-gray-800 focus:border-orange-500 text-white placeholder-gray-600 rounded-xl px-4 py-3 outline-none transition-colors text-sm";

  return (
    <section id="contact" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="section-hidden text-center mb-14">
          <span className="text-orange-500 font-semibold tracking-widest uppercase text-sm">Get In Touch</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold mt-3" style={{ fontFamily: "'Playfair Display', serif" }}>
            Reserve Your <span className="text-gradient">Table</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">Book your table in advance and enjoy a seamless dining experience at The Burger Hub.</p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Tabs */}
          {!submitted && (
            <div className="flex bg-gray-950 border border-gray-800 rounded-2xl p-1 mb-6">
              {(["book", "check"] as const).map((t) => (
                <button key={t} onClick={() => setTab(t)} className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all capitalize ${tab === t ? "bg-orange-500 text-white" : "text-gray-400 hover:text-white"}`}>
                  {t === "book" ? "📅 Book a Table" : "🔍 Check My Reservation"}
                </button>
              ))}
            </div>
          )}

          {submitted && confirmation ? (
            <ConfirmationCard
              data={confirmation}
              onPrint={handlePrint}
              onNew={() => { setSubmitted(false); setConfirmation(null); setTab("book"); }}
            />
          ) : tab === "check" ? (
            <div className="bg-gray-950 border border-gray-800 rounded-2xl p-8">
              <h3 className="text-white font-bold text-lg mb-2">Check Reservation Status</h3>
              <p className="text-gray-500 text-sm mb-5">Enter your Reservation ID from your booking slip to see the current status.</p>
              <CheckStatus />
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-gray-950 border border-gray-800 rounded-2xl p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-2 block">Full Name *</label>
                  <input required className={inputClass} placeholder="John Doe" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div>
                  <label className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-2 block">Email *</label>
                  <input required type="email" className={inputClass} placeholder="john@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-2 block">Phone</label>
                  <input type="tel" className={inputClass} placeholder="+91 98765 43210" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div>
                  <label className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-2 block">Guests *</label>
                  <select required className={inputClass} value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })}>
                    {["1", "2", "3", "4", "5", "6", "7", "8+"].map((n) => <option key={n} value={n}>{n} {n === "1" ? "Guest" : "Guests"}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-2 block">Date *</label>
                  <input required type="date" className={inputClass} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} min={new Date().toISOString().split("T")[0]} />
                </div>
                <div>
                  <label className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-2 block">Time *</label>
                  <select required className={inputClass} value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })}>
                    <option value="">Select time</option>
                    {["11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM"].map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-2 block">Special Requests</label>
                <textarea className={`${inputClass} resize-none`} rows={3} placeholder="Any dietary requirements or special occasions?" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </div>
              {error && <div className="bg-red-900/30 border border-red-500/40 text-red-400 text-sm px-4 py-3 rounded-xl">{error}</div>}
              <button type="submit" disabled={loading} className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold text-lg transition-all hover:scale-[1.02] flex items-center justify-center gap-2 orange-glow">
                {loading ? <Loader2 size={20} className="animate-spin" /> : <Send size={18} />}
                {loading ? "Submitting..." : "Request Reservation"}
              </button>
              <p className="text-gray-600 text-xs text-center">Your reservation will be confirmed by the restaurant. Save your Reservation ID to track status.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
