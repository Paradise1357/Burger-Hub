import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { Reservation } from "@/app/types";

function getRedis() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  const { Redis } = require("@upstash/redis");
  return new Redis({ url, token });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, date, time, guests, message } = body;

    if (!name || !email || !date || !time || !guests) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const reservation: Reservation = {
      id: `RES-${Date.now()}`,
      name, email, phone, date, time, guests, message,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    // Save to Redis (if configured)
    const redis = getRedis();
    if (redis) {
      await redis.lpush("reservations", JSON.stringify(reservation));
    } else {
      console.warn("Upstash Redis not configured — reservation not persisted.");
    }

    // Send email via Resend
    let emailStatus = "not_sent";
    const apiKey = process.env.RESEND_API_KEY;
    const ownerEmail = process.env.RESTAURANT_EMAIL;

    if (apiKey && ownerEmail) {
      try {
        const resend = new Resend(apiKey);
        const result = await resend.emails.send({
          from: "The Burger Hub <onboarding@resend.dev>",
          to: ownerEmail,
          subject: `🍔 New Reservation — ${name} on ${date} at ${time}`,
          html: `
            <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#111;color:#fff;padding:32px;border-radius:12px;border:1px solid #222;">
              <h1 style="color:#f97316;margin:0 0 4px;">🍔 New Table Reservation</h1>
              <p style="color:#9ca3af;margin:0 0 24px;font-size:14px;">The Burger Hub — Admin Notification</p>
              <table style="width:100%;border-collapse:collapse;font-size:15px;">
                <tr><td style="padding:10px 0;color:#6b7280;border-bottom:1px solid #222;width:40%">Reservation ID</td><td style="padding:10px 0;color:#f97316;font-weight:700;border-bottom:1px solid #222;font-family:monospace">${reservation.id}</td></tr>
                <tr><td style="padding:10px 0;color:#6b7280;border-bottom:1px solid #222;">Guest Name</td><td style="padding:10px 0;color:#fff;font-weight:600;border-bottom:1px solid #222;">${name}</td></tr>
                <tr><td style="padding:10px 0;color:#6b7280;border-bottom:1px solid #222;">Email</td><td style="padding:10px 0;color:#fff;border-bottom:1px solid #222;">${email}</td></tr>
                <tr><td style="padding:10px 0;color:#6b7280;border-bottom:1px solid #222;">Phone</td><td style="padding:10px 0;color:#fff;border-bottom:1px solid #222;">${phone || "—"}</td></tr>
                <tr><td style="padding:10px 0;color:#6b7280;border-bottom:1px solid #222;">Date</td><td style="padding:10px 0;color:#fff;font-weight:600;border-bottom:1px solid #222;">${date}</td></tr>
                <tr><td style="padding:10px 0;color:#6b7280;border-bottom:1px solid #222;">Time</td><td style="padding:10px 0;color:#fff;font-weight:600;border-bottom:1px solid #222;">${time}</td></tr>
                <tr><td style="padding:10px 0;color:#6b7280;border-bottom:1px solid #222;">Guests</td><td style="padding:10px 0;color:#fff;border-bottom:1px solid #222;">${guests}</td></tr>
                <tr><td style="padding:10px 0;color:#6b7280;">Special Requests</td><td style="padding:10px 0;color:#fff;">${message || "None"}</td></tr>
              </table>
              <div style="margin-top:24px;padding:16px;background:#1a1a1a;border-radius:8px;border-left:3px solid #f97316;">
                <p style="margin:0;color:#9ca3af;font-size:13px;">Visit <strong style="color:#fff;">burger-hub-psi.vercel.app/admin</strong> to manage this reservation.</p>
              </div>
            </div>
          `,
        });
        emailStatus = result.error ? "failed" : "sent";
        if (result.error) console.error("Resend error:", result.error);
      } catch (emailErr) {
        emailStatus = "failed";
        console.error("Email exception:", emailErr);
      }
    } else {
      console.warn("Resend not configured — email not sent.");
    }

    return NextResponse.json({ success: true, id: reservation.id, emailStatus });

  } catch (err) {
    console.error("Reserve route error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
