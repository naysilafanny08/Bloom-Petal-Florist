import { NextResponse } from "next/server";
import { getSql } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const sql = getSql();
    await sql`SELECT 1`;
    return NextResponse.json({ status: "ok", database: "connected" }, { status: 200 });
 } catch (e) {
  console.error("HEALTH ERROR:", e);
  }
}
