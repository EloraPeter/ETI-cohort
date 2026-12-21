import { NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { verifyAdminRequest } from "@/lib/supabase/verifyAdmin";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await verifyAdminRequest(request))) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const { id } = await params;
  const parsed = z.object({
    title: z.string().trim().min(1).max(200),
    week_number: z.number().int().min(1).max(52),
    week_theme: z.string().trim().min(1).max(200),
    outcome: z.string().trim().min(1).max(1000),
  }).safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Enter a title, week, theme and outcome." }, { status: 400 });
  const db = createAdminClient();
  const { data: curriculum } = await db.from("curricula").select("id").eq("id", id).maybeSingle();
  if (!curriculum) return NextResponse.json({ error: "Curriculum not found." }, { status: 404 });
  for (let attempt = 0; attempt < 3; attempt++) {
    const { data: last, error: lookupError } = await db.from("curriculum_classes").select("class_number")
      .eq("curriculum_id", id).order("class_number", { ascending: false }).limit(1).maybeSingle();
    if (lookupError) break;
    const { data, error } = await db.from("curriculum_classes").insert({
      ...parsed.data, curriculum_id: id, class_number: (last?.class_number ?? 0) + 1,
    }).select("*").single();
    if (!error) return NextResponse.json({ class: data }, { status: 201 });
    if (error.code !== "23505") break;
  }
  return NextResponse.json({ error: "Could not add class. Please try again." }, { status: 409 });
}
