import { NextResponse } from "next/server";
import { getPublicCourses } from "@/lib/courses/publicCourses";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return NextResponse.json({ courses: await getPublicCourses() }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Course catalogue temporarily unavailable." }, { status: 503 });
  }
}
