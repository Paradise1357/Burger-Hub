import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import fs from "fs";
import path from "path";
import { Reservation } from "@/app/types";

const DB = path.join(process.cwd(), "data", "reservations.json");

function readDB(): Reservation[] {
  try {
    return JSON.parse(fs.readFileSync(DB, "utf-8"));
  } catch {
    return [];
  }
}

function writeDB(data: Reservation[]) {
  fs.writeFileSync(DB, JSON.stringify(data, null, 2));
}

export async function POST(req: NextRequest) {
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

  // Save to JSON store
  const all = readDB();
  all.unshift(reservation);
  writeDB(all);

  // Send email via Resend
  const resend = new Resend(process.env.RESEND_API_KEY);
  const ownerEmail = process.env.RESTAURANT_EMAIL!;
  let emailStatus = "not_sent";
  let emailError = null;

  try {
    // Owner notification — always goes to RESTAURANT_EMAIL (safe for free tier)
    const ownerResult = await resend.emails.send({
      from: "The Burger Hub <onboarding@resend.dev>",
      to: ownerEmail,
      subject: `🍔 New Reservation — ${name} on ${date} at ${time}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#111;color:#fff;padding:32px;border-radius:12px;border:1px solid #222;">
          <div style="margin-bottom:24px;">
            <h1 style="color:#f97316;margin:0 0 4px;">🍔 New Table Reservation</h1>
            <p style="color:#9ca3af;margin:0;font-size:14px;">The Burger Hub — Admin Notification</p>
          </div>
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
            <p style="margin:0;color:#9ca3af;font-size:13px;">Visit your admin dashboard to confirm or manage this reservation.</p>
          </div>
        </div>
      `,
    });

    if (ownerResult.error) {
      emailError = ownerResult.error;
      emailStatus = "failed";
      console.error("Resend owner email error:", JSON.stringify(ownerResult.error));
    } else {
      emailStatus = "sent";
      console.log("Owner email sent, id:", ownerResult.data?.id);
    }

    // Customer confirmation — only send if customer email matches owner email (free tier restriction)
    // OR if you have a verified domain, this will always work
    if (email.toLowerCase() === ownerEmail.toLowerCase()) {
      await resend.emails.send({
        from: "The Burger Hub <onboarding@resend.dev>",
        to: email,
        subject: `✅ Reservation Confirmed — The Burger Hub`,
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#111;color:#fff;padding:32px;border-radius:12px;border:1px solid #222;">
            <h1 style="color:#f97316;">Your Reservation is Received!</h1>
            <p style="color:#9ca3af;">Hi ${name}, we've received your reservation and will confirm it shortly.</p>
            <table style="width:100%;border-collapse:collapse;font-size:15px;margin-top:16px;">
              <tr><td style="padding:10px 0;color:#6b7280;border-bottom:1px solid #222;width:40%">Reservation ID</td><td style="padding:10px 0;color:#f97316;font-weight:700;border-bottom:1px solid #222;font-family:monospace">${reservation.id}</td></tr>
              <tr><td style="padding:10px 0;color:#6b7280;border-bottom:1px solid #222;">Date</td><td style="padding:10px 0;color:#fff;font-weight:600;border-bottom:1px solid #222;">${date}</td></tr>
              <tr><td style="padding:10px 0;color:#6b7280;border-bottom:1px solid #222;">Time</td><td style="padding:10px 0;color:#fff;font-weight:600;border-bottom:1px solid #222;">${time}</td></tr>
              <tr><td style="padding:10px 0;color:#6b7280;">Guests</td><td style="padding:10px 0;color:#fff;">${guests}</td></tr>
            </table>
            <p style="color:#6b7280;font-size:13px;margin-top:24px;">📍 123 Burger Street, Koramangala, Bengaluru | 📞 +91 98765 43210</p>
          </div>
        `,
      });
    }

  } catch (err) {
    emailError = err instanceof Error ? err.message : String(err);
    emailStatus = "failed";
    console.error("Email exception:", emailError);
  }

  return NextResponse.json({
    success: true,
    id: reservation.id,
    emailStatus,
    ...(emailError && { emailError }),
  });
}
