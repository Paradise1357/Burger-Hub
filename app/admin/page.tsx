"use client";
import { useState, useEffect, useCallback } from "react";
import { LogOut, RefreshCw, Users, Clock, CheckCircle, XCircle, Search, Calendar, Phone, Mail, MessageSquare } from "lucide-react";
import { Reservation, ReservationStatus } from "@/app/types";

const STATUS_STYLES: Record<ReservationStatus, string> = {
  pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  confirmed: "bg-green-500/20 text-green-400 border-green-500/30",
  cancelled: "bg-red-500/20 text-red-400 border-red-500/30",
};

const STATUS_ICONS: Record<ReservationStatus, React.ReactNode> = {
  pending: <Clock size={12} />,
  confirmed: <CheckCircle size={12} />,
  cancelled: <XCircle size={12} />,
};

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [authError, setAuthError] = useState("");
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<ReservationStatus | "all">("all");
  const [updating, setUpdating] = useState<string | null>(null);

  const fetchReservations = useCallback(async (pwd: string) => {
    setLoading(true);
    try {
      const res = await fetch("/api/reservations", { headers: { "x-admin-password": pwd } });
      if (!res.ok) throw new Error("Unauthorized");
      setReservations(await res.json());
    } catch {
      setAuthed(false);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/reservations", { headers: { "x-admin-password": password } });
    if (res.ok) {
      setAuthed(true);
      setReservations(await res.json());
    } else {
      setAuthError("Incorrect password. Please try again.");
    }
  };

  const updateStatus = async (id: string, status: ReservationStatus) => {
    setUpdating(id);
    try {
      const res = await fetch("/api/reservations", {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "x-admin-password": password },
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        const updated = await res.json();
        setReservations((prev) => prev.map((r) => (r.id === id ? updated : r)));
      }
    } finally {
      setUpdating(null);
    }
  };

  useEffect(() => {
    if (authed) {
      const interval = setInterval(() => fetchReservations(password), 30000);
      return () => clearInterval(interval);
    }
  }, [authed, password, fetchReservations]);

  const filtered = reservations.filter((r) => {
    const matchSearch = search === "" || [r.name, r.email, r.phone, r.id].some((v) => v?.toLowerCase().includes(search.toLowerCase()));
    const matchStatus = filterStatus === "all" || r.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const counts = {
    all: reservations.length,
    pending: reservations.filter((r) => r.status === "pending").length,
    confirmed: reservations.filter((r) => r.status === "confirmed").length,
    cancelled: reservations.filter((r) => r.status === "cancelled").length,
  };

  // Login screen
  if (!authed) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <div className="text-3xl font-extrabold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
              <span className="text-white">The </span><span className="text-orange-500">Burger Hub</span>
            </div>
            <p className="text-gray-500 text-sm">Admin Dashboard</p>
          </div>
          <form onSubmit={handleLogin} className="bg-gray-950 border border-gray-800 rounded-2xl p-8 space-y-4">
            <h2 className="text-white font-bold text-xl mb-2">Sign In</h2>
            <div>
              <label className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-2 block">Admin Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full bg-black border border-gray-800 focus:border-orange-500 text-white placeholder-gray-600 rounded-xl px-4 py-3 outline-none transition-colors text-sm"
              />
            </div>
            {authError && <p className="text-red-400 text-sm">{authError}</p>}
            <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-bold transition-all">
              Access Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="bg-gray-950 border-b border-gray-800 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="font-extrabold text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>
          <span className="text-white">Burger Hub </span><span className="text-orange-500">Admin</span>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => fetchReservations(password)} className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} /> Refresh
          </button>
          <button onClick={() => { setAuthed(false); setPassword(""); }} className="flex items-center gap-2 text-gray-400 hover:text-red-400 text-sm transition-colors">
            <LogOut size={15} /> Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total", count: counts.all, icon: <Users size={20} />, color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
            { label: "Pending", count: counts.pending, icon: <Clock size={20} />, color: "text-yellow-400", bg: "bg-yellow-500/10 border-yellow-500/20" },
            { label: "Confirmed", count: counts.confirmed, icon: <CheckCircle size={20} />, color: "text-green-400", bg: "bg-green-500/10 border-green-500/20" },
            { label: "Cancelled", count: counts.cancelled, icon: <XCircle size={20} />, color: "text-red-400", bg: "bg-red-500/10 border-red-500/20" },
          ].map(({ label, count, icon, color, bg }) => (
            <div key={label} className={`border rounded-2xl p-5 ${bg}`}>
              <div className={`${color} mb-2`}>{icon}</div>
              <div className="text-3xl font-bold text-white">{count}</div>
              <div className="text-gray-500 text-sm mt-1">{label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, phone or ID..."
              className="w-full bg-gray-950 border border-gray-800 focus:border-orange-500 text-white placeholder-gray-600 rounded-xl pl-9 pr-4 py-2.5 outline-none transition-colors text-sm"
            />
          </div>
          <div className="flex gap-2">
            {(["all", "pending", "confirmed", "cancelled"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize transition-all ${filterStatus === s ? "bg-orange-500 text-white" : "bg-gray-950 border border-gray-800 text-gray-400 hover:border-orange-500 hover:text-orange-500"}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Reservations */}
        {loading ? (
          <div className="text-center py-20 text-gray-500">Loading reservations...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-500">No reservations found.</div>
        ) : (
          <div className="space-y-4">
            {filtered.map((r) => (
              <div key={r.id} className="bg-gray-950 border border-gray-800 hover:border-gray-700 rounded-2xl p-6 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  {/* Left info */}
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="text-white font-bold text-lg">{r.name}</h3>
                      <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border capitalize ${STATUS_STYLES[r.status]}`}>
                        {STATUS_ICONS[r.status]} {r.status}
                      </span>
                      <span className="text-gray-600 text-xs font-mono">{r.id}</span>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center gap-2 text-gray-400">
                        <Mail size={14} className="text-orange-500/70" /> {r.email}
                      </div>
                      {r.phone && (
                        <div className="flex items-center gap-2 text-gray-400">
                          <Phone size={14} className="text-orange-500/70" /> {r.phone}
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-gray-400">
                        <Calendar size={14} className="text-orange-500/70" /> {r.date} at {r.time}
                      </div>
                      <div className="flex items-center gap-2 text-gray-400">
                        <Users size={14} className="text-orange-500/70" /> {r.guests} {parseInt(r.guests) === 1 ? "Guest" : "Guests"}
                      </div>
                      {r.message && (
                        <div className="flex items-start gap-2 text-gray-400 sm:col-span-2">
                          <MessageSquare size={14} className="text-orange-500/70 mt-0.5 flex-shrink-0" /> {r.message}
                        </div>
                      )}
                    </div>

                    <p className="text-gray-600 text-xs">Received: {new Date(r.createdAt).toLocaleString("en-IN")}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex sm:flex-col gap-2 flex-shrink-0">
                    {r.status !== "confirmed" && (
                      <button
                        onClick={() => updateStatus(r.id, "confirmed")}
                        disabled={updating === r.id}
                        className="flex items-center gap-1.5 bg-green-500/20 hover:bg-green-500 border border-green-500/30 text-green-400 hover:text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all disabled:opacity-50"
                      >
                        <CheckCircle size={14} /> Confirm
                      </button>
                    )}
                    {r.status !== "cancelled" && (
                      <button
                        onClick={() => updateStatus(r.id, "cancelled")}
                        disabled={updating === r.id}
                        className="flex items-center gap-1.5 bg-red-500/20 hover:bg-red-500 border border-red-500/30 text-red-400 hover:text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all disabled:opacity-50"
                      >
                        <XCircle size={14} /> Cancel
                      </button>
                    )}
                    {r.status !== "pending" && (
                      <button
                        onClick={() => updateStatus(r.id, "pending")}
                        disabled={updating === r.id}
                        className="flex items-center gap-1.5 bg-yellow-500/20 hover:bg-yellow-500 border border-yellow-500/30 text-yellow-400 hover:text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all disabled:opacity-50"
                      >
                        <Clock size={14} /> Pending
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
