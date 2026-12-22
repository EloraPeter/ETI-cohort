import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { verifyAdminRequest } from "@/lib/supabase/verifyAdmin";
import { z } from "zod";
import { catalogueFields } from "@/lib/courses/catalogueFields";

export async function GET(request: Request) {
  const email = await verifyAdminRequest(request);
  if (!email) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const supabase = createAdminClient();
  const { data: curricula, error } = await supabase.from("curricula").select("*").order("created_at", { ascending: false });

  if (error) {
    console.error("Admin curricula fetch failed:", error);
    return NextResponse.json({ error: "Failed to load curricula." }, { status: 500 });
  }

  return NextResponse.json({ curricula: curricula ?? [] });
}

export async function POST(request: Request) {
  if (!(await verifyAdminRequest(request))) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const parsed = catalogueFields.partial().extend({
    code: z.string().trim().min(2).max(40),
    name: z.string().trim().min(2).max(160),
  }).safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Enter a code and name for the curriculum." }, { status: 400 });
  const { data, error } = await createAdminClient().from("curricula").insert(parsed.data).select("*").single();
  if (error) return NextResponse.json({ error: error.code === "23505" ? "That curriculum code already exists." : "Could not create curriculum." }, { status: 400 });
  return NextResponse.json({ curriculum: data }, { status: 201 });
}
