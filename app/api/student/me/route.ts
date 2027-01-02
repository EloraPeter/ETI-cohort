import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getStudentChecklist } from "@/lib/checklist/getStudentChecklist";
import type { Student } from "@/lib/supabase/types";

export async function GET(request: Request) {
  const token = (request.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "").trim();
  if (!token) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const supabase = createAdminClient();
  const { data: userData, error: authError } = await supabase.auth.getUser(token);
  const user = userData.user;
  if (authError || !user) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const { data: linkedStudent, error: linkedError } = await supabase
    .from("students")
    .select("*")
    .eq("auth_user_id", user.id)
    .maybeSingle();
  if (linkedError) {
    console.error("Student dashboard lookup failed.", linkedError);
    return NextResponse.json({ error: "Could not load your learner account." }, { status: 500 });
  }

  let student = linkedStudent as Student | null;

  // A self-created account can connect to an existing enrolment only
  // after Supabase confirms the email. The update is conditional, so it
  // cannot replace another account already linked to that student.
  if (!student && user.email && user.email_confirmed_at) {
    const exactEmailPattern = user.email.replace(/[\\%_]/g, "\\$&");
    const { data: matches, error: matchError } = await supabase
      .from("students")
      .select("id")
      .ilike("email", exactEmailPattern)
      .eq("status", "active")
      .is("auth_user_id", null)
      .limit(2);
    if (matchError) {
      console.error("Verified learner enrolment lookup failed.", matchError);
      return NextResponse.json({ error: "Could not load your learner account." }, { status: 500 });
    }
    if (matches?.length === 1 && matches[0]?.id) {
      const { data: linked, error: linkError } = await supabase
        .from("students")
        .update({ auth_user_id: user.id })
        .eq("id", matches[0].id)
        .is("auth_user_id", null)
        .select("*")
        .maybeSingle();
      if (linkError) {
        console.error("Verified learner account could not be linked.", linkError);
        return NextResponse.json({ error: "Could not connect your enrolment yet." }, { status: 500 });
      }
      student = linked as Student | null;
    }
  }

  if (!student || student.status !== "active") {
    const metadataName = user.user_metadata?.full_name;
    return NextResponse.json({
      student: null,
      cohort: null,
      checklist: [],
      account: {
        name: typeof metadataName === "string" ? metadataName : null,
        email: user.email ?? null,
      },
    });
  }

  const [{ data: cohort, error: cohortError }, checklist] = await Promise.all([
    supabase.from("cohorts").select("*").eq("id", student.cohort_id).maybeSingle(),
    getStudentChecklist(student.id, student.cohort_id),
  ]);
  if (cohortError) console.error("Student cohort lookup failed.", cohortError);

  return NextResponse.json({ student, cohort: cohort ?? null, checklist });
}
