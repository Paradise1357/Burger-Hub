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
    const auth = req.headers.get("x-admin-password");
    if (auth !== process.env.ADMIN_PASSWORD) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const redis = getRedis();
    if (!redis) {
      return NextResponse.json([]);
    }

    const raw = await redis.lrange("reservations", 0, -1);
    const reservations: Reservation[] = raw.map((r: unknown) =>
      typeof r === "string" ? JSON.parse(r) : r
    );

    return NextResponse.json(reservations);
  } catch (err) {
    console.error("GET reservations error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const auth = req.headers.get("x-admin-password");
    if (auth !== process.env.ADMIN_PASSWORD) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id, status } = await req.json();

    const redis = getRedis();
    if (!redis) {
      return NextResponse.json({ error: "Database not configured" }, { status: 503 });
    }

    const raw = await redis.lrange("reservations", 0, -1);
    const reservations: Reservation[] = raw.map((r: unknown) =>
      typeof r === "string" ? JSON.parse(r) : r
    );

    const idx = reservations.findIndex((r) => r.id === id);
    if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });

    reservations[idx].status = status;
    await redis.lset("reservations", idx, JSON.stringify(reservations[idx]));

    return NextResponse.json(reservations[idx]);
  } catch (err) {
    console.error("PATCH reservations error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
