"use client";
import { useState } from "react";
import { useScrollReveal } from "./useScrollReveal";
import { Send, CheckCircle, Loader2 } from "lucide-react";

export default function Contact() {
  const ref = useScrollReveal();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [reservationId, setReservationId] = useState("");
  const [emailStatus, setEmailStatus] = useState("");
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
      setReservationId(data.id);
      setEmailStatus(data.emailStatus);
      setSubmitted(true);
      setForm({ name: "", email: "", phone: "", date: "", time: "", guests: "2", message: "" });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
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
          {submitted ? (
            <div className="bg-green-900/30 border border-green-500/40 rounded-2xl p-10 text-center">
              <CheckCircle className="text-green-500 mx-auto mb-4" size={48} />
              <h3 className="text-white text-2xl font-bold mb-2">Reservation Received!</h3>
              <p className="text-gray-400 mb-4">
                {emailStatus === "sent"
                  ? "A confirmation email has been sent to the restaurant."
                  : "Your booking is saved. The restaurant will contact you shortly."}
              </p>
              <div className="inline-block bg-gray-900 border border-gray-700 rounded-xl px-6 py-3">
                <span className="text-gray-500 text-sm">Reservation ID: </span>
                <span className="text-orange-500 font-bold">{reservationId}</span>
              </div>
              <div className="mt-6">
                <button onClick={() => setSubmitted(false)} className="text-orange-500 hover:text-orange-400 text-sm font-semibold transition-colors">
                  Make another reservation →
                </button>
              </div>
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

              {error && (
                <div className="bg-red-900/30 border border-red-500/40 text-red-400 text-sm px-4 py-3 rounded-xl">{error}</div>
              )}

              <button type="submit" disabled={loading} className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold text-lg transition-all hover:scale-[1.02] flex items-center justify-center gap-2 orange-glow">
                {loading ? <Loader2 size={20} className="animate-spin" /> : <Send size={18} />}
                {loading ? "Submitting..." : "Confirm Reservation"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
