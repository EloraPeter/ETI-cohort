import { NextResponse } from "next/server";
import { getPublicListings } from "@/lib/cohorts/publicListings";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const cohorts = (await getPublicListings()).map((item) => ({
      id: item.id, curriculumId: item.curriculumId, title: item.title, program: item.program, description: item.description,
      startDate: item.startDate, duration: item.duration, format: item.format, tuition: item.tuition, status: item.status,
      viewUrl: `https://cohort.eloratechinstitute.com/cohorts/${item.id}`,
      applicationUrl: item.status === "open" && item.registrationOpen
        ? item.applicationUrl || `https://cohort.eloratechinstitute.com/register?cohort=${item.id}` : null,
    }));
    return NextResponse.json({ cohorts }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Upcoming cohorts are temporarily unavailable." }, { status: 503 });
  }
}
