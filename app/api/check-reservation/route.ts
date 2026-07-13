import { NextRequest, NextResponse } from "next/server";
import { Reservation } from "@/app/types";

function getRedis() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  const { Redis } = require("@upstash/redis");
  return new Redis({ url, token });
}

export async function GET(req: NextRequest) {
  try {
    const id = req.nextUrl.searchParams.get("id")?.trim().toUpperCase();
    if (!id) return NextResponse.json({ error: "Reservation ID is required" }, { status: 400 });

    const redis = getRedis();
    if (!redis) return NextResponse.json({ error: "Service unavailable" }, { status: 503 });

    const raw = await redis.lrange("reservations", 0, -1);
    const reservations: Reservation[] = raw.map((r: unknown) =>
      typeof r === "string" ? JSON.parse(r) : r
    );

    const reservation = reservations.find((r) => r.id === id);
    if (!reservation) return NextResponse.json({ error: "Reservation not found" }, { status: 404 });

    // Return only safe fields — no other customers' data
    return NextResponse.json({
      id: reservation.id,
      name: reservation.name,
      date: reservation.date,
      time: reservation.time,
      guests: reservation.guests,
      status: reservation.status,
      createdAt: reservation.createdAt,
    });
  } catch (err) {
    console.error("Check reservation error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
