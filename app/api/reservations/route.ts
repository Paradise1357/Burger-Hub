import { NextRequest, NextResponse } from "next/server";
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

export async function GET(req: NextRequest) {
  const auth = req.headers.get("x-admin-password");
  if (auth !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(readDB());
}

export async function PATCH(req: NextRequest) {
  const auth = req.headers.get("x-admin-password");
  if (auth !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, status } = await req.json();
  const all = readDB();
  const idx = all.findIndex((r) => r.id === id);
  if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });

  all[idx].status = status;
  writeDB(all);
  return NextResponse.json(all[idx]);
}
